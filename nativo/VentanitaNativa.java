package com.rutafacil.app;

/* Buzón 102 (2026-12-29): ventanita NATIVA embebida en la pantalla de ruta.
   Ricardo decidió: «Haz la ventanita nativa embebida en la pantalla», tras el veredicto
   de que funciona mejor que el mapa en capa web.
   Antes: el mapa chico era una vista nativa DEBAJO del WebView, vista por un hueco
   transparente; su posición se mandaba desde JavaScript por cuadro y en scroll rápido
   iba atrasada respecto a las tarjetas (se veía horrible, a veces negro vacío).
   Ahora: una vista nativa OPACA en su propio layout, encima del WebView, ocupando el
   espacio reservado de la tarjeta del mapa. Su posición se sincroniza desde Android
   con el scroll del WebView (OnScrollChangeListener, mismo cuadro, sin puente JS),
   recortada entre el encabezado y la barra inferior que la web reporta. Botón nativo
   «⤢ Ver en grande» abre MapaNativoActivity; tocar un pin muestra quién es.
   La web solo pasa datos (pines/ruta/bodega ya calculados) y el rectángulo reservado.
   No mueve dinero ni toca la nube: solo dibuja. */
import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.Outline;
import android.graphics.Rect;
import android.graphics.drawable.GradientDrawable;
import android.net.ConnectivityManager;
import android.net.NetworkInfo;
import android.os.Handler;
import android.os.Looper;
import android.view.Gravity;
import android.view.MotionEvent;
import android.view.View;
import android.view.ViewGroup;
import android.view.ViewOutlineProvider;
import android.webkit.WebView;
import android.widget.Button;
import android.widget.FrameLayout;
import android.widget.TextView;

import com.google.android.gms.maps.CameraUpdateFactory;
import com.google.android.gms.maps.GoogleMap;
import com.google.android.gms.maps.MapView;
import com.google.android.gms.maps.OnMapReadyCallback;
import com.google.android.gms.maps.model.BitmapDescriptorFactory;
import com.google.android.gms.maps.model.LatLng;
import com.google.android.gms.maps.model.LatLngBounds;
import com.google.android.gms.maps.model.MapStyleOptions;
import com.google.android.gms.maps.model.Marker;
import com.google.android.gms.maps.model.MarkerOptions;
import com.google.android.gms.maps.model.PolylineOptions;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.List;

public class VentanitaNativa {
    public interface Fallo { void alFallar(String motivo); }

    /* Raíz con recorte: la ventanita no tapa el encabezado fijo ni la barra inferior
       cuando la tarjeta se desliza por debajo de ellos. */
    private static class Raiz extends FrameLayout {
        int clipArriba = 0;   /* px de ventana: no dibujar/tocar por encima de esto */
        int clipAbajo = Integer.MAX_VALUE;
        Raiz(Context c) { super(c); }
        @Override protected void dispatchDraw(Canvas canvas) {
            int arriba = Math.max(0, clipArriba - getTop());
            int abajo = Math.min(getHeight(), clipAbajo - getTop());
            if (abajo <= arriba) return;
            canvas.save();
            canvas.clipRect(0, arriba, getWidth(), abajo);
            super.dispatchDraw(canvas);
            canvas.restore();
        }
        @Override public boolean dispatchTouchEvent(MotionEvent e) {
            float yVentana = e.getY() + getTop();
            if (yVentana < clipArriba || yVentana > clipAbajo) return false; /* pasa a la web */
            return super.dispatchTouchEvent(e);
        }
    }

    private static VentanitaNativa inst;

    private final Activity act;
    private final WebView web;
    private Raiz raiz;
    private MapView mapView;
    private GoogleMap map;
    private Button btnGrande;
    private TextView info;
    private TextView letrero;
    private boolean creada = false;
    private boolean lista = false;      /* onMapReady ya llegó */
    private boolean visible = false;
    private boolean oscuro = false;
    private String idActual = "";
    private String firmaDatos = "";
    private String jsonActual = "{}";
    private JSONObject datos = new JSONObject();
    private int contenidoIzq = 0;       /* px: rectángulo reservado en coords del documento */
    private int contenidoArriba = 0;
    private int ancho = 0;
    private int alto = 0;
    private Fallo fallo;
    private final Handler handler = new Handler(Looper.getMainLooper());
    private Runnable watchdog;

    private VentanitaNativa(Activity act, WebView web) { this.act = act; this.web = web; }

    private int dp(int v) { return Math.round(v * act.getResources().getDisplayMetrics().density); }

    public static synchronized VentanitaNativa de(Activity act, WebView web) {
        if (inst == null || inst.act != act) inst = new VentanitaNativa(act, web);
        return inst;
    }
    public static synchronized VentanitaNativa actual() { return inst; }

    private void crearSiFalta() {
        if (creada) return;
        creada = true;
        raiz = new Raiz(act);
        raiz.setElevation(dp(6));
        raiz.setOutlineProvider(new ViewOutlineProvider() {
            @Override public void getOutline(View v, Outline o) {
                o.setRoundRect(0, 0, v.getWidth(), v.getHeight(), dp(16));
            }
        });
        raiz.setClipToOutline(true);
        mapView = new MapView(act);
        raiz.addView(mapView, new FrameLayout.LayoutParams(
            ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        mapView.onCreate(null);
        mapView.getMapAsync(new OnMapReadyCallback() {
            @Override public void onMapReady(GoogleMap g) {
                map = g; lista = true;
                if (watchdog != null) handler.removeCallbacks(watchdog);
                aplicaEstilo();
                dibujaDatos(true);
                if (letrero != null && hayInternet()) letrero.setVisibility(View.GONE);
            }
        });
        /* un solo botón claro para agrandar, nativo, sin duplicados web encima */
        btnGrande = new Button(act);
        btnGrande.setText("⤢ Ver en grande");
        btnGrande.setTextSize(16);
        btnGrande.setAllCaps(false);
        btnGrande.setTextColor(Color.rgb(15, 23, 42));
        GradientDrawable bg = new GradientDrawable();
        bg.setColor(Color.rgb(134, 239, 172));
        bg.setCornerRadius(dp(14));
        btnGrande.setBackground(bg);
        btnGrande.setPadding(dp(14), dp(6), dp(14), dp(6));
        btnGrande.setOnClickListener(v -> {
            try {
                Intent i = new Intent(act, MapaNativoActivity.class);
                i.putExtra("json", jsonActual);
                i.putExtra("oscuro", oscuro);
                i.putExtra("titulo", "Mapa");
                i.putExtra("modo", "grande");
                act.startActivity(i);
            } catch (Exception e) { }
        });
        FrameLayout.LayoutParams bp = new FrameLayout.LayoutParams(
            ViewGroup.LayoutParams.WRAP_CONTENT, dp(48), Gravity.BOTTOM | Gravity.END);
        bp.setMargins(dp(10), dp(10), dp(10), dp(10));
        raiz.addView(btnGrande, bp);
        /* info del pin tocado */
        info = new TextView(act);
        info.setTextSize(15);
        info.setPadding(dp(10), dp(6), dp(10), dp(6));
        info.setVisibility(View.GONE);
        FrameLayout.LayoutParams ip = new FrameLayout.LayoutParams(
            ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT,
            Gravity.BOTTOM | Gravity.START);
        ip.setMargins(dp(10), dp(10), dp(10), dp(10));
        raiz.addView(info, ip);
        /* letrero de respaldo/sin internet: nunca un hueco vacío sin explicación */
        letrero = new TextView(act);
        letrero.setTextSize(15);
        letrero.setGravity(Gravity.CENTER);
        letrero.setPadding(dp(14), dp(10), dp(14), dp(10));
        letrero.setVisibility(View.GONE);
        FrameLayout.LayoutParams lp = new FrameLayout.LayoutParams(
            ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT,
            Gravity.CENTER);
        lp.setMargins(dp(16), dp(16), dp(16), dp(16));
        raiz.addView(letrero, lp);
        ViewGroup contenido = act.findViewById(android.R.id.content);
        contenido.addView(raiz, new FrameLayout.LayoutParams(10, 10));
        raiz.setVisibility(View.GONE);
        /* sincronía de scroll NATIVA: mismo cuadro que el WebView, sin puente JS */
        web.setOnScrollChangeListener((v, sx, sy, osx, osy) -> reposicionar());
    }

    private boolean hayInternet() {
        try {
            ConnectivityManager cm = (ConnectivityManager) act.getSystemService(Context.CONNECTIVITY_SERVICE);
            NetworkInfo ni = cm != null ? cm.getActiveNetworkInfo() : null;
            return ni != null && ni.isConnected();
        } catch (Exception e) { return true; }
    }

    private void aplicaEstilo() {
        int fondo = oscuro ? Color.rgb(26, 32, 28) : Color.rgb(232, 238, 228);
        if (raiz != null) raiz.setBackgroundColor(fondo);
        if (info != null) {
            GradientDrawable g = new GradientDrawable();
            g.setColor(oscuro ? Color.argb(235, 27, 34, 24) : Color.argb(235, 255, 255, 255));
            g.setCornerRadius(dp(12));
            info.setBackground(g);
            info.setTextColor(oscuro ? Color.rgb(241, 245, 249) : Color.rgb(15, 23, 42));
        }
        if (letrero != null) {
            GradientDrawable g = new GradientDrawable();
            g.setColor(oscuro ? Color.argb(240, 27, 34, 24) : Color.argb(240, 255, 255, 255));
            g.setCornerRadius(dp(14));
            letrero.setBackground(g);
            letrero.setTextColor(oscuro ? Color.rgb(241, 245, 249) : Color.rgb(15, 23, 42));
        }
        if (map != null) {
            try {
                map.setMapStyle(oscuro ? new MapStyleOptions(
                    "[{\"elementType\":\"geometry\",\"stylers\":[{\"color\":\"#1b2218\"}]}," +
                    "{\"elementType\":\"labels.text.fill\",\"stylers\":[{\"color\":\"#c3cdbb\"}]}," +
                    "{\"elementType\":\"labels.text.stroke\",\"stylers\":[{\"color\":\"#12170f\"}]}," +
                    "{\"featureType\":\"road\",\"elementType\":\"geometry\",\"stylers\":[{\"color\":\"#2e3a2a\"}]}," +
                    "{\"featureType\":\"water\",\"elementType\":\"geometry\",\"stylers\":[{\"color\":\"#12262e\"}]}]")
                    : null);
            } catch (Exception e) { }
        }
    }

    /* cfg (px ya convertidos por el plugin): x,y,w,h del espacio reservado en coords del
       documento; clipArriba/clipAbajo en coords de ventana; json, oscuro, id. */
    public void mostrar(JSONObject cfg, Fallo alFallar) {
        act.runOnUiThread(() -> {
            try {
                crearSiFalta();
                fallo = alFallar;
                boolean oscuroNuevo = cfg.optBoolean("oscuro", false);
                boolean cambioTema = oscuroNuevo != oscuro;
                oscuro = oscuroNuevo;
                contenidoIzq = cfg.optInt("x", 0);
                contenidoArriba = cfg.optInt("y", 0);
                ancho = Math.max(10, cfg.optInt("w", 10));
                alto = Math.max(10, cfg.optInt("h", 10));
                raiz.clipArriba = cfg.optInt("clipArriba", 0);
                raiz.clipAbajo = cfg.optInt("clipAbajo", Integer.MAX_VALUE);
                String id = cfg.optString("id", "");
                String json = cfg.optString("json", "{}");
                boolean cambioId = !id.equals(idActual);
                idActual = id;
                if (!json.equals(firmaDatos)) {
                    firmaDatos = json;
                    jsonActual = json;
                    try { datos = new JSONObject(json); } catch (Exception e) { datos = new JSONObject(); }
                    if (lista) dibujaDatos(cambioId);
                } else if (cambioId && lista) {
                    dibujaDatos(true);
                }
                if (cambioTema || !visible) aplicaEstilo();
                /* al volver a mostrar o cambiar tema, re-encuadrar pines: nunca mar vacío */
                if (lista && (cambioTema || !visible)) dibujaDatos(true);
                if (!hayInternet()) {
                    letrero.setText("Sin internet: el mapa puede verse incompleto. Tus paradas siguen aquí abajo.");
                    letrero.setVisibility(View.VISIBLE);
                } else if (lista) {
                    letrero.setVisibility(View.GONE);
                }
                if (!visible) {
                    visible = true;
                    raiz.setVisibility(View.VISIBLE);
                    try { mapView.onResume(); } catch (Exception e) { }
                    if (!lista) {
                        if (watchdog != null) handler.removeCallbacks(watchdog);
                        watchdog = () -> {
                            if (!lista && visible) {
                                letrero.setText("Google Maps no cargó; se ve el mapa de respaldo. Tus paradas siguen aquí abajo.");
                                letrero.setVisibility(View.VISIBLE);
                                if (fallo != null) fallo.alFallar("Google Maps embebido no confirmó en 9 s");
                            }
                        };
                        handler.postDelayed(watchdog, 9000);
                    }
                }
                reposicionar();
            } catch (Exception e) {
                if (alFallar != null) alFallar.alFallar("Ventanita nativa: " + e.getMessage());
            }
        });
    }

    public void ocultar() {
        act.runOnUiThread(() -> {
            if (!creada || !visible) return;
            visible = false;
            if (watchdog != null) handler.removeCallbacks(watchdog);
            raiz.setVisibility(View.GONE);
            try { mapView.onPause(); } catch (Exception e) { }
        });
    }

    private void reposicionar() {
        if (!creada || !visible) return;
        int arriba = contenidoArriba - web.getScrollY();
        int izq = contenidoIzq - web.getScrollX();
        FrameLayout.LayoutParams p = (FrameLayout.LayoutParams) raiz.getLayoutParams();
        if (p.width != ancho || p.height != alto || p.leftMargin != izq || p.topMargin != arriba) {
            p.width = ancho; p.height = alto;
            p.leftMargin = izq; p.topMargin = arriba;
            p.gravity = Gravity.TOP | Gravity.START;
            raiz.setLayoutParams(p);
        }
        /* fuera del recorte por completo: no dibujar ni agarrar toques */
        boolean enPantalla = arriba + alto > raiz.clipArriba && arriba < raiz.clipAbajo;
        raiz.setVisibility(enPantalla ? View.VISIBLE : View.INVISIBLE);
    }

    private void dibujaDatos(boolean encuadrar) {
        if (map == null) return;
        try {
            map.clear();
            map.setTrafficEnabled(true);
            map.getUiSettings().setZoomControlsEnabled(false);
            map.getUiSettings().setMyLocationButtonEnabled(false);
            map.getUiSettings().setScrollGesturesEnabled(true);
            map.getUiSettings().setZoomGesturesEnabled(true);
            List<LatLng> todos = new ArrayList<>();
            JSONObject bod = datos.optJSONObject("bod");
            if (bod != null && bod.has("lat")) {
                LatLng b = new LatLng(bod.optDouble("lat"), bod.optDouble("lng"));
                map.addMarker(new MarkerOptions().position(b).title("Bodega")
                    .icon(BitmapDescriptorFactory.defaultMarker(BitmapDescriptorFactory.HUE_ORANGE)));
                todos.add(b);
            }
            JSONArray pts = datos.optJSONArray("pts");
            if (pts != null) {
                for (int i = 0; i < pts.length(); i++) {
                    JSONObject o = pts.optJSONObject(i);
                    if (o == null || !o.has("lat")) continue;
                    LatLng p = new LatLng(o.optDouble("lat"), o.optDouble("lng"));
                    String n = o.optString("n", o.optString("t", ""));
                    String hace = o.optString("hace", "");
                    float hue = hueDe(o.has("col") ? o.optString("col", "") : o.optString("color", ""));
                    Marker mk = map.addMarker(new MarkerOptions().position(p).title(n)
                        .snippet(hace)
                        .icon(BitmapDescriptorFactory.defaultMarker(hue)));
                    if (mk != null) mk.setTag(n + (hace.isEmpty() ? "" : " · " + hace));
                    todos.add(p);
                }
            }
            JSONArray line = datos.optJSONArray("line");
            if (line != null && line.length() > 1) {
                PolylineOptions po = new PolylineOptions().width(dp(5)).color(Color.rgb(46, 125, 50));
                for (int i = 0; i < line.length(); i++) {
                    JSONObject o = line.optJSONObject(i);
                    if (o != null && o.has("lat")) po.add(new LatLng(o.optDouble("lat"), o.optDouble("lng")));
                }
                map.addPolyline(po);
            }
            if (encuadrar) {
                if (todos.size() == 1) {
                    map.moveCamera(CameraUpdateFactory.newLatLngZoom(todos.get(0), 14f));
                } else if (todos.size() > 1) {
                    LatLngBounds.Builder bb = new LatLngBounds.Builder();
                    for (LatLng p : todos) bb.include(p);
                    /* encuadre sin contar pines lejanos que arruinan el zoom (buzon98) */
                    try { map.moveCamera(CameraUpdateFactory.newLatLngBounds(bb.build(), dp(48))); }
                    catch (Exception e) {
                        map.moveCamera(CameraUpdateFactory.newLatLngZoom(todos.get(0), 12f));
                    }
                }
            }
            map.setOnMarkerClickListener(marker -> {
                Object tag = marker.getTag();
                info.setText(tag != null ? String.valueOf(tag) : marker.getTitle());
                info.setVisibility(View.VISIBLE);
                marker.showInfoWindow();
                return true;
            });
        } catch (Exception e) {
            letrero.setText("Google Maps no cargó; se ve el mapa de respaldo. Tus paradas siguen aquí abajo.");
            letrero.setVisibility(View.VISIBLE);
            if (fallo != null) fallo.alFallar("Ventanita nativa dibujo: " + e.getMessage());
        }
    }

    private float hueDe(String color) {
        if (color == null) return BitmapDescriptorFactory.HUE_GREEN;
        String c = color.toLowerCase();
        if (c.contains("info") || c.contains("blue") || c.contains("#2196") || c.contains("#1e88") || c.contains("azul"))
            return BitmapDescriptorFactory.HUE_AZURE;
        if (c.contains("8e5bb5") || c.contains("purple") || c.contains("#9c27") || c.contains("morado"))
            return BitmapDescriptorFactory.HUE_VIOLET;
        if (c.contains("red") || c.contains("#e53935") || c.contains("#f44336") || c.contains("#d32f2f") || c.contains("rojo"))
            return BitmapDescriptorFactory.HUE_RED;
        if (c.contains("orange") || c.contains("#ff98") || c.contains("naranja"))
            return BitmapDescriptorFactory.HUE_ORANGE;
        return BitmapDescriptorFactory.HUE_GREEN;
    }

    public JSONObject estado() {
        JSONObject o = new JSONObject();
        try {
            o.put("creada", creada);
            o.put("lista", lista);
            o.put("visible", visible);
            o.put("id", idActual);
            o.put("oscuro", oscuro);
            if (creada) {
                Rect r = new Rect();
                raiz.getGlobalVisibleRect(r);
                o.put("raiz", raiz.getLeft() + "," + raiz.getTop() + "," + raiz.getWidth() + "x" + raiz.getHeight());
                o.put("visibleRect", r.left + "," + r.top + "," + r.width() + "x" + r.height());
                o.put("clip", raiz.clipArriba + ".." + raiz.clipAbajo);
            }
            o.put("webScroll", web.getScrollX() + "," + web.getScrollY());
        } catch (Exception e) { }
        return o;
    }

    public void alPausar() { if (creada) try { mapView.onPause(); } catch (Exception e) { } }
    public void alReanudar() { if (creada && visible) try { mapView.onResume(); } catch (Exception e) { } }
    public void alDestruir() {
        if (watchdog != null) handler.removeCallbacks(watchdog);
        if (creada) try { mapView.onDestroy(); } catch (Exception e) { }
        if (inst == this) inst = null;
    }
}
