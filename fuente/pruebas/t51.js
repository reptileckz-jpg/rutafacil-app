/* 51 · APK de PRUEBAS: etiqueta "🧪 PRUEBAS" solo cuando la app trae la nube de pruebas; no tapa toques */
const {chromium}=require('playwright');let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
(async()=>{const b=await chromium.launch();const errs=[];
for(const pr of [true,false]){const p=await (await b.newContext({viewport:{width:390,height:844}})).newPage();p.on('pageerror',e=>errs.push(String(e)));
 await p.addInitScript(pr=>{window.__pnTest=1;if(pr){window.PN_PRUEBAS=1;window.PN_FB={apiKey:'x',projectId:'rf-pruebas'}}},pr);
 await p.goto('file:///mnt/user-data/outputs/platanos-primera-vez.html');await p.waitForTimeout(800);
 const r=await p.evaluate(()=>{var e=document.getElementById('pr51');return e?{t:e.textContent,pe:getComputedStyle(e).pointerEvents,d:diagTxt77().split('\n')[0]}:null});
 if(pr)ok(r&&/PRUEBAS · rf-pruebas/.test(r.t)&&r.pe==='none'&&/APK de PRUEBAS · nube rf-pruebas/.test(r.d),'con la nube de pruebas: etiqueta arriba (sin tapar toques) y el reporte lo dice',r);
 else ok(r===null,'en la app real no sale nada',r);await p.close()}
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
