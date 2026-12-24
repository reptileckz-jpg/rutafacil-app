/* 80 · contar la bodega con una carga que trajo un chofer sin pesar: pregunta y puede cargárselo al chofer */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const prep=()=>p.evaluate(()=>{S.role='admin';S.pinOk[pinKey()]=true;S.popVisto={admin:iso(TODAY),cont:iso(TODAY)};S.precio.conf=iso(TODAY);S.modal=null;S.tab.admin='bodega';var c=S.cargas[0];c.pesar80={ch:1,f:iso(TODAY),h:'08:00',kgM:1710,cajas:0};var k=CNT.filter(x=>x[2]==='kgVerde')[0][0];S.cnt={tipo:'dia',rv:'',ra:'',mv:'',ma:''};S.cnt[k]=String(S.inv.kgVerde-10);S._v80=S.cnt[k];S.cnt82={mot:'Se echó a perder'};return {nm:S.mermas.length,nf:S.faltantes.length,kv:S.inv.kgVerde}});
const reg=()=>p.evaluate(()=>{var k=CNT.filter(x=>x[2]==='kgVerde')[0][0];var v=S._v80;S.cnt[k]=v;render();document.querySelector('[data-act="registrarcnt"]').click();return {m:S.modal&&S.modal.t||document.body.innerText.match(/Faltan [^\n]*/)?.[0]||'',hay:!!document.querySelector('[data-act="cnt80"]')}});
let a=await prep();let r=await reg();
ok(r.hay&&/Faltan 10 kg/.test(JSON.stringify(r)),'pregunta qué fue lo que falta',r);
r=await p.evaluate((a)=>{window._dbg=JSON.stringify({c82:S.cnt82,cnt:S.cnt});document.querySelector('[data-act="cnt80"][data-m="ch"]').click();if(!S.mermas.length)return {dbg:window._dbg};var mm=S.mermas[S.mermas.length-1],f=S.faltantes[S.faltantes.length-1];return {nm:S.mermas.length-a.nm,nf:S.faltantes.length-a.nf,mv:mm.valor,fm:f.m,fch:f.ch,ok:!!S.cargas[0].pesar80.ok,kv:S.inv.kgVerde,kv0:a.kv}},a);
ok(r.nm===1&&r.nf===1&&r.mv===0&&r.fm>0&&r.fch===1,'"Cárgaselo": faltante al chofer y la merma queda en $0',r);
ok(r.ok&&r.kv===r.kv0-10,'la carga queda pesada y la bodega con lo contado',r);
a=await prep();r=await reg();r=await p.evaluate((a)=>{document.querySelector('[data-act="cnt80"][data-m="me"]').click();var mm=S.mermas[S.mermas.length-1];return {nm:S.mermas.length-a.nm,nf:S.faltantes.length-a.nf,mv:mm.valor}},a);
ok(r.nm===1&&r.nf===0&&r.mv>0,'"Es merma": queda como merma del negocio',r);
r=await p.evaluate(()=>{S.cargas.forEach(c=>{if(c.pesar80)c.pesar80.ok=1});var k=CNT.filter(x=>x[2]==='kgVerde')[0][0];S.cnt={tipo:'dia',rv:'',ra:'',mv:'',ma:''};S.cnt[k]=String(S.inv.kgVerde-10);S.cnt82={mot:'Se echó a perder'};var n=S.mermas.length;S.modal=null;render();document.querySelector('[data-act="registrarcnt"]').click();return {n:S.mermas.length-n,hay:!!document.querySelector('[data-act="cnt80"]')}});
ok(r.n===1&&!r.hay,'sin carga por pesar: se registra como siempre',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
