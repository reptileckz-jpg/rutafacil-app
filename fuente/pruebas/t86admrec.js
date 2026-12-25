/* 86 · el cierre del dueño recibido ya no sale "sin recibir" */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';S.chSt=S.chSt||{};S.chSt[ADM85]={salida:{ok:true},cierre:{sent:true,res:{efe:280}},log:[{c:1,total:280,pago:280}],cierreReg:null};S.chofHoy=ADM85;var a=(cierresHoy().filter(z=>z.id===+ADM85)[0]||{}).rec;S.cierreReg=280;S.recep={ok:1};render();var b=(cierresHoy().filter(z=>z.id===+ADM85)[0]||{}).rec;return {adm:ADM85,a,b,ad:adm86(ADM85)}});
ok(r.a===false&&r.b===true,'recibido cuenta en la guía',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
