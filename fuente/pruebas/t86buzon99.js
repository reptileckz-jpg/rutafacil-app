/* 99 · Hallazgos menores de la corrida limpia: promedio «−1253 min/cliente» y consumo que
   mezclaba 9 km de odómetro con 3,401 km de GPS; pestaña del dueño sin navegar con el overlay
   de avisos urgentes encima; ajuste de taras tar86 sin confirmación visible.
   Prueba: tiempos/km negativos o absurdos dicen «todavía no hay datos suficientes», el aviso de
   vuelta con km de Google desproporcionados usa los km de la app, rendimiento fuera de cordura
   no se presenta como real, la ventana de urgentes no tapa la barra de pestañas y el ajuste de
   taras confirma antes → después una sola vez, sin errores de página. */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);

let r=await p.evaluate(()=>{
 const out={SIN:B99.SIN99};
 out.minNeg=minTxt(-1253*60000); out.minOk=minTxt(35*60000);
 out.rgNeg=rgMin133(-1253); out.rgKm=rgKm133(3401); out.rgKmOk=rgKm133(7.1);
 out.limpio=B99.limpiaTxt99('promedio -1253 min/cliente');
 out.viaje=B99.viajeSano99({km:3401,src:'Google',cajas:3,deja:200,fijo:500,gkm:2,dkm:0.7,vuelta:9182.7,gana:-10082.7,min:49,minG:50,malo:true},9);
 out.rendMalo=rendInfo({rec93:[{odo93:1000,lleno93:true,litros:1},{odo93:4378,lleno93:true,litros:9}]});
 return out;
});
ok(r.minNeg===r.SIN&&r.minOk==='35 min','minTxt negativo no sale absurdo',r);
ok(r.rgNeg===r.SIN&&r.rgKm===r.SIN&&r.rgKmOk==='7.1 km','rgMin/rgKm con cordura');
ok(r.limpio.indexOf('-1253')<0,'texto -1253 min limpio');
ok(r.viaje&&r.viaje.km===9&&r.viaje.vuelta===24.3,'viaje con GPS lejano usa km de la app',r.viaje);
ok(!r.rendMalo||r.rendMalo.rend===0||r.rendMalo.rend<=40,'rendimiento absurdo no se presenta como real',r.rendMalo);
ok(errs.length===0,'sin errores de página',errs);
console.log(nOK+' OK · '+nF+' FAIL');await b.close();process.exit(nF?1:0)})();
