/* 82 · un pedido muy grande queda por confirmar y no cuenta para madurar */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage({viewport:{width:412,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';S.pinOk[pinKey()]=true;S.popVisto={admin:iso(TODAY),cont:iso(TODAY)};S.precio.conf=iso(TODAY);S.avPrecio=[];S.modal=null;S.tab.admin='inicio';
 var ay=iso(new Date(TODAY.getTime()-864e5));S.rutasHist=(S.rutasHist||[]).concat([{ch:1,f:ay,log:[{c:S.cli[0].id,R:2},{c:S.cli[1].id,R:3}]}]);S.inv.verdes=200;S.inv.maduras=0;
 S.cli.forEach(c=>c.ped=null);var h0=madSugHTML();S.cli[0].ped={R:500,M:0,cuando:'hoy',nota:''};S.cli[1].ped={R:4,M:0,cuando:'hoy'};render();
 var e=document.querySelector('main [data-x="ped82"]');return {h0:h0.replace(/<[^>]+>/g,' '),h1:madSugHTML().replace(/<[^>]+>/g,' '),t:e?e.innerText.replace(/\s+/g,' '):'',av:S.avPrecio.filter(x=>/Pedido muy grande/.test(x)).length,ped:S.cli[0].ped.R}});
ok(!/500/.test(r.h1)&&/pedidos por 4/.test(r.h1),'el pedido de 500 no cuenta para madurar; el normal sí',r);
ok(/500 cajas/.test(r.t)&&r.av===1&&r.ped===500,'al dueño le sale para confirmarlo y le llega URGENTE; el pedido no se borra',r);
r=await p.evaluate(()=>{document.querySelector('main [data-act="ped82"][data-v="si"]').click();return madSugHTML().replace(/<[^>]+>/g,' ')});
ok(/pedidos por 504/.test(r),'al confirmarlo ya cuenta',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
