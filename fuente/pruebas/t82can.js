/* 82 · "Hoy por canal" suma a todos los choferes; Cuadre no cuenta dos veces los abonos */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{var otro=S.choferes.filter(c=>c.puesto==='chofer'&&+c.id!==+S.chofHoy)[0];S.rutaDia80=iso(TODAY);S.log=[{c:1,R:2,M:0,total:520}];S.chSt=S.chSt||{};S.chSt[otro.id]={chofHoy:+otro.id,rutaDia80:iso(TODAY),log:[{c:2,R:4,M:10,total:1222}]};
 var d=document.createElement('div');d.innerHTML=canalCard();return {t:d.innerText.replace(/\s+/g,' '),n:S.log.length}});
ok(/1,742/.test(r.t)&&/6 cajas/.test(r.t)&&!/ejemplo/.test(r.t),'suma la ruta de los dos choferes',r);
ok(r.n===1,'no cambia la ruta del chofer en pantalla',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
