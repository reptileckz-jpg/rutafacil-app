/* 104 · Siguiente palanca de velocidad: tarjetas muertas de Inicio dueño no se
   generan, tabCuenta/c30Items con caché por huella. Sin cambiar totales. */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{
  const adm=()=>true,noAdm=()=>false;
  return {huellaEstable:B104.huellaTxt104(['a','b'])===B104.huellaTxt104(['a','b']),
    huellaCambia:B104.huellaTxt104(['a'])!==B104.huellaTxt104(['a','a']),
    inicioDueno:B104.esInicioDueno104({role:'admin',tab:{admin:'inicio'}},adm),
    otraTab:!B104.esInicioDueno104({role:'admin',tab:{admin:'rutas'}},adm),
    chofer:!B104.esInicioDueno104({role:'rep',tab:{admin:'inicio'}},noAdm),
    stats:!!B104.stats};
});
ok(r.huellaEstable&&r.huellaCambia,'huella de textos estable y sensible',r);
ok(r.inicioDueno&&r.otraTab&&r.chofer,'guardia solo Inicio dueño');
ok(r.stats,'B104.stats presente');
ok(errs.length===0,'sin errores de página',errs);
console.log(nOK+' OK · '+nF+' FAIL');await b.close();process.exit(nF?1:0)})();
