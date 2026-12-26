/* 86 · 183 · en "En el banco" la transferencia que no llegó dice "No llegó" y no "+ $450" */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const r=await p.evaluate(()=>{S.role='admin';S.bancoMov=[{t:'Transferencia',m:450,n:'X · Danu',f:iso(TODAY),pend79:'no',falt81:1}];var d=document.createElement('div');d.innerHTML=bancoCardHTML();return d.textContent});
ok(/No llegó/.test(r)&&!/\+ \$450/.test(r),'dice "No llegó" y no "+ $450"',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
