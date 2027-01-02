/* 86 · pendientes de la sección: urgentes y nuevos primero, solo 3 a la vista */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';var A=[];for(var i=0;i<7;i++)S.avPrecio.push('Falta pagar Agua'+i+' ($10'+i+'), tocaba sáb 10 oct');S.tab.admin='gastos';render();var d=document.querySelector('[data-x="pnd86"]');var vis=Array.from(d.querySelectorAll('.it88')).filter(x=>x.style.display!=='none').map(x=>x.textContent.slice(0,22));var bt=d.querySelector('[data-act="pn107mas"]');bt&&bt.click();d=document.querySelector('[data-x="pnd86"]');var vis2=Array.from(d.querySelectorAll('.it88')).filter(x=>x.style.display!=='none').length;return {vis,bt:!!bt,vis2}});
ok(r.vis.length===5&&/Agua6/.test(r.vis[0])&&r.bt&&r.vis2>=8,'solo 5, el más nuevo primero, y Ver 20 más',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
