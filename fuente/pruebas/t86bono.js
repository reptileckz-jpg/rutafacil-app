/* 86 · un extra pendiente se puede quitar */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(async()=>{S.role='admin';var ch=S.choferes.filter(x=>x.puesto==='chofer')[0];S.bonos.push({ch:ch.id,m:100,mot:'error',pend:true});var h=szDesg(ch);var d=document.createElement('div');d.innerHTML=h;document.body.appendChild(d);var btn=d.querySelector('[data-act="bono86x"]');var n=S.bonos.length;btn&&btn.click();await new Promise(r=>setTimeout(r,30));return {btn:!!btn,n0:n,n1:S.bonos.length}});
ok(r.btn&&r.n1===r.n0-1,'Quitar borra el extra',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
