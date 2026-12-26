/* 86 · 180 · permisos a la vista del dueño en cualquier pantalla; la tarjeta de fiar dice cuánto y el límite */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const r=await p.evaluate(()=>{S.role='admin';var c=S.cli[0];S.permisos=[{c:c.id,ch:S.choferes[0].id,est:'pend',f:iso(TODAY),m86:450,lim86:333,deb86:120}];
 S.tab.admin='bodega';render();var ban=document.getElementById('perm86b');var a=!!ban&&/fiar a/.test(ban.textContent);
 S.tab.admin='inicio';render();var m=document.querySelector('main');var pc=m.querySelector('[data-x="perm86"]');return {a,primero:m.firstElementChild===pc,txt:pc?pc.textContent:''}});
ok(r.a,'en Bodega sale arriba "Te están esperando"',r);
ok(r.primero,'en Inicio la tarjeta de permisos va primero',r);
ok(/Quiere fiarle \$450/.test(r.txt)&&/límite es \$333/.test(r.txt),'la tarjeta dice cuánto quiere fiar y el límite',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
