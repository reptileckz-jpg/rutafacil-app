/* 86 · 190 · "Ir" desde el aviso de taras abre "Ajuste por conteo" */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const r=await p.evaluate(async()=>{S.role='admin';S.tab.admin='inicio';render();var c=document.createElement('div');c.className='card';c.innerHTML='Cuéntalas en Bodega → "Comprar cajas o ajustar el conteo" → "Ajuste por conteo" <button id="ir90">Ir</button>';document.body.appendChild(c);
 document.getElementById('ir90').addEventListener('click',()=>{S.tab.admin='bodega';render()});document.getElementById('ir90').click();await new Promise(r=>setTimeout(r,300));
 var d=document.querySelector('details[data-k="bzcj"]');return {tipo:S.cj&&S.cj.tipo,open:!!(d&&d.open)}});
ok(r.tipo==='conteo'&&r.open,'abre "Comprar cajas o ajustar el conteo" en Ajuste por conteo',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
