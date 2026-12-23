/* ===================== 61 · Faltante en la venta local: queda registrado a nombre del vendedor (pruebas en celulares, 23 dic) =====================
   Reportes 0707 y 0728 del Claude de la PC: el vendedor de mostrador vendía $200 y entregaba $150; solo salía el letrero
   "Faltaron $50 en la venta local" y no quedaba en faltantes, ni en Descuadres, ni al pagarle su semana.
   Ahora: al recibir el corte con dinero de menos, el faltante queda registrado a nombre del vendedor (como el de los choferes: se descuenta
   al pagarle, salvo que el dueño lo quite) y queda una línea en el historial.
   ============================================================================================ */
function vl61Vendedor() {
  try {
    var L = (S.choferes || []).filter(function (c) { return c && !c.baja && !c.arch && c.puesto === 'local'; });
    return L.length ? L[0] : null;
  } catch (e) { return null; }
}
window.addEventListener('click', function (e) {
  try {
    var b = e.target && e.target.closest && e.target.closest('[data-act="vlcorterec"]'); if (!b) return;
    var c = S.vlCorte; if (!c || c.rec != null || S.vlCorteRec === '' || S.vlCorteRec == null) return;
    var tot = num(c.tot), antes = c;
    setTimeout(function () {
      try {
        if (S.vlCorte !== antes || antes.rec == null || antes.f61) return;
        var df = r2(num(antes.rec) - tot); antes.f61 = 1;
        if (df >= -0.005) return;
        var v = vl61Vendedor(), m = r2(-df);
        S.faltantes = S.faltantes || [];
        S.faltantes.push({ ch: v ? +v.id : null, m: m, fecha: iso(TODAY), desc: !!v, pend: true, vl61: 1 });
        S.hist.push({ t: fmtF(iso(TODAY)) + ' ' + hhmm(), q: 'Administrador', x: 'Corte de venta local: faltaron ' + money(m) + (v ? ' (a cargo de ' + (v.n || 'el vendedor') + ')' : ' (no hay vendedor de mostrador dado de alta)') });
        render(); try { if (typeof nbEmpuja === 'function') nbEmpuja(); } catch (er) {}
      } catch (er) {}
    }, 0);
  } catch (er) {}
}, true);
