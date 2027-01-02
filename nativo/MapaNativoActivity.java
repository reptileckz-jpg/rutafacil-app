package com.rutafacil.app;

/* Buzón 100 (2026-12-29): mapa NATIVO en la misma capa que su interfaz, como Uber.
   Ricardo: «yo quiero mapa nativo tambien» / «tu hazlo, no esperes a claude».
   El mapa en línea de la web va DEBAJO del WebView y se ve por un hueco transparente:
   al hacer scroll rápido la posición nativa va atrasada respecto a las tarjetas web.
   Esta pantalla es 100% nativa (MapView de Maps SDK en layout propio): ventanita chica
   (mapa arriba, tarjeta nativa abajo) y vista grande (mapa completo), sin scroll web
   encima, sin botones duplicados ni tarjetas flotando.
   Datos por Intent desde RutaNativa.mapaNativo: JSON {pts:[{lat,lng,n,hace,color}],
   line:[{lat,lng}], bod:{lat,lng}|null}, oscuro (bool), titulo, modo ("grande"|"ventana").
   No mueve dinero ni toca la nube: solo dibuja lo que la web le pasa. */
import android.app.Activity;
import android.graphics.Color;
import android.graphics.drawable.GradientDrawable;
import android.os.Bundle;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.widget.Button;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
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

public class MapaNativoActivity extends Activity implements OnMapReadyCallback {
    private MapView mapView;
    private GoogleMap map;
    private LinearLayout tarjeta;
    private TextView info;
    private Button btnModo;
    private boolean grande;
    private boolean oscuro;
    private JSONObject datos = new JSONObject();

    private int dp(int v) { return Math.round(v * getResources().getDisplayMetrics().density); }

    /* Botón grande legible en claro y oscuro, sin depender del tema de la app. */
    private Button botonGrande(String textoBtn, boolean oscuroTema) {
        Button b = new Button(this);
        b.setText(textoBtn);
        b.setTextSize(17);
        b.setAllCaps(false);
        b.setTextColor(Color.rgb(15, 23, 42));
        GradientDrawable bg = new GradientDrawable();
        bg.setColor(Color.rgb(134, 239, 172));
        bg.setCornerRadius(dp(14));
        b.setBackground(bg);
        b.setPadding(dp(14), dp(8), dp(14), dp(8));
        return b;
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        if (getActionBar() != null) getActionBar().hide();
        oscuro = getIntent().getBooleanExtra("oscuro", false);
        getWindow().setStatusBarColor(oscuro ? Color.rgb(18, 23, 15) : Color.rgb(241, 245, 249));
        grande = !"ventana".equals(getIntent().getStringExtra("modo"));
        String titulo = getIntent().getStringExtra("titulo");
        if (titulo == null || titulo.isEmpty()) titulo = "Mapa";
        try { datos = new JSONObject(getIntent().getStringExtra("json") == null ? "{}" : getIntent().getStringExtra("json")); }
        catch (Exception e) { datos = new JSONObject(); }

        int fondo = oscuro ? Color.rgb(18, 23, 15) : Color.rgb(241, 245, 249);
        int tarjetaBg = oscuro ? Color.rgb(27, 34, 24) : Color.WHITE;
        int texto = oscuro ? Color.rgb(241, 245, 249) : Color.rgb(15, 23, 42);
        int suave = oscuro ? Color.rgb(195, 205, 187) : Color.rgb(71, 85, 105);

        LinearLayout raiz = new LinearLayout(this);
        raiz.setOrientation(LinearLayout.VERTICAL);
        raiz.setBackgroundColor(fondo);

        /* encabezado nativo: título + una sola salida evidente */
        LinearLayout cab = new LinearLayout(this);
        cab.setOrientation(LinearLayout.HORIZONTAL);
        cab.setGravity(Gravity.CENTER_VERTICAL);
        cab.setBackgroundColor(tarjetaBg);
        cab.setPadding(dp(14), dp(8), dp(10), dp(8));
        TextView tit = new TextView(this);
        tit.setText(titulo);
        tit.setTextSize(20);
        tit.setTextColor(texto);
        tit.setBackgroundColor(Color.TRANSPARENT);
        tit.setSingleLine(true);
        tit.setEllipsize(android.text.TextUtils.TruncateAt.END);
        tit.setGravity(Gravity.CENTER_VERTICAL);
        tit.setTypeface(tit.getTypeface(), android.graphics.Typeface.BOLD);
        cab.addView(tit, new LinearLayout.LayoutParams(0, dp(56), 1f));
        Button cerrar = botonGrande("Cerrar", oscuro);
        cerrar.setOnClickListener(v -> finish());
        LinearLayout.LayoutParams cp = new LinearLayout.LayoutParams(dp(124), dp(56));
        cp.leftMargin = dp(10);
        cab.addView(cerrar, cp);
        raiz.addView(cab, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, dp(72)));

        /* el mapa nativo, en su propio hueco del layout (no bajo ningún WebView) */
        FrameLayout marco = new FrameLayout(this);
        mapView = new MapView(this);
        marco.addView(mapView, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        raiz.addView(marco, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f));
        mapView.onCreate(savedInstanceState);
        mapView.getMapAsync(this);

        /* tarjeta nativa abajo: leyenda/info del pin + cambiar ventanita/grande */
        tarjeta = new LinearLayout(this);
        tarjeta.setOrientation(LinearLayout.VERTICAL);
        GradientDrawable gd = new GradientDrawable();
        gd.setColor(tarjetaBg);
        gd.setCornerRadii(new float[]{dp(18), dp(18), dp(18), dp(18), 0, 0, 0, 0});
        tarjeta.setBackground(gd);
        tarjeta.setPadding(dp(16), dp(12), dp(16), dp(14));
        info = new TextView(this);
        info.setText("Cada color es un chofer. Rojo: sin chofer. Toca un pin para ver quién es.");
        info.setTextSize(16);
        info.setTextColor(suave);
        info.setBackgroundColor(Color.TRANSPARENT);
        tarjeta.addView(info, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));
        btnModo = botonGrande("", oscuro);
        btnModo.setOnClickListener(v -> { grande = !grande; aplicaModo(); });
        LinearLayout.LayoutParams bp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, dp(56));
        bp.topMargin = dp(10);
        tarjeta.addView(btnModo, bp);
        raiz.addView(tarjeta, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));

        setContentView(raiz);
        aplicaModo();
    }

    private void aplicaModo() {
        /* ventanita: la tarjeta se ve completa abajo; grande: solo el botón para volver */
        info.setVisibility(grande ? View.GONE : View.VISIBLE);
        btnModo.setText(grande ? "Ver en ventanita" : "Ver en grande");
    }

    @Override
    public void onMapReady(GoogleMap googleMap) {
        map = googleMap;
        try {
            map.setTrafficEnabled(true);
            map.getUiSettings().setZoomControlsEnabled(true);
            map.getUiSettings().setMyLocationButtonEnabled(false);
            if (oscuro) {
                map.setMapStyle(new MapStyleOptions(
                    "[{\"elementType\":\"geometry\",\"stylers\":[{\"color\":\"#1b2218\"}]}," +
                    "{\"elementType\":\"labels.text.fill\",\"stylers\":[{\"color\":\"#c3cdbb\"}]}," +
                    "{\"elementType\":\"labels.text.stroke\",\"stylers\":[{\"color\":\"#12170f\"}]}," +
                    "{\"featureType\":\"road\",\"elementType\":\"geometry\",\"stylers\":[{\"color\":\"#2e3a2a\"}]}," +
                    "{\"featureType\":\"water\",\"elementType\":\"geometry\",\"stylers\":[{\"color\":\"#12262e\"}]}]"));
            }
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
            if (todos.size() == 1) {
                map.moveCamera(CameraUpdateFactory.newLatLngZoom(todos.get(0), 14f));
            } else if (todos.size() > 1) {
                LatLngBounds.Builder bb = new LatLngBounds.Builder();
                for (LatLng p : todos) bb.include(p);
                map.moveCamera(CameraUpdateFactory.newLatLngBounds(bb.build(), dp(56)));
            }
            map.setOnMarkerClickListener(marker -> {
                Object tag = marker.getTag();
                info.setText(tag != null ? String.valueOf(tag) : marker.getTitle());
                info.setVisibility(View.VISIBLE);
                marker.showInfoWindow();
                return true;
            });
        } catch (Exception e) {
            info.setText("Google Maps no cargó en esta pantalla. Cierra y usa el mapa de la pantalla anterior.");
            info.setVisibility(View.VISIBLE);
        }
    }

    private float hueDe(String color) {
        if (color == null) return BitmapDescriptorFactory.HUE_GREEN;
        String c = color.toLowerCase();
        /* valores reales de la web (data-j): col = var(--info), var(--accent), #8E5BB5, rojos */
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

    @Override protected void onResume() { super.onResume(); if (mapView != null) mapView.onResume(); }
    @Override protected void onPause() { if (mapView != null) mapView.onPause(); super.onPause(); }
    @Override protected void onDestroy() { if (mapView != null) mapView.onDestroy(); super.onDestroy(); }
    @Override public void onLowMemory() { super.onLowMemory(); if (mapView != null) mapView.onLowMemory(); }
    @Override protected void onSaveInstanceState(Bundle out) { super.onSaveInstanceState(out); if (mapView != null) mapView.onSaveInstanceState(out); }
}
