/* 86 · 156 · un aviso "Pésala tú en la bodega" ya no congela la app al abrir (dibujo sin fin) y "Ir" lleva a Contar bodega */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
await p.evaluate(()=>{S.role='admin';S.tab.admin='inicio';S.avPrecio=S.avPrecio||[];S.avPrecio.push('Llegó la carga de Roly: 40 cajas. Pésala tú en la bodega antes de venderla.');S.avPrecio.push('Llegó la carga de Tito: 20 cajas. Contar bodega cuando llegue.');window.__nr=0;var _r=render;render=function(){window.__nr++;return _r.apply(this,arguments)};render()});
await p.waitForTimeout(400);const a=await p.evaluate(()=>window.__nr);await p.waitForTimeout(1500);const c=await p.evaluate(()=>window.__nr);
ok(c-a<=3,'con dos avisos de pesar la carga, Inicio deja de dibujarse (no se congela)',{antes:a,despues:c});
const n2=await p.evaluate(async()=>{var n0=window.__nr;avDestino('Llegó la carga de Roly: 40 cajas. Pésala tú en la bodega antes de venderla.');await new Promise(r=>setTimeout(r,600));return window.__nr-n0});
ok(n2===0,'calcular a dónde lleva el aviso no redibuja la pantalla (eso era lo que se repetía sin fin)',n2);
const r=await p.evaluate(()=>{var d=avDestino('Llegó la carga de Roly: 40 cajas. Pésala tú en la bodega antes de venderla.');return d});
ok(r&&r.t==='bodega'&&/registrarcnt/.test(r.sel||''),'"Ir" de ese aviso lleva a Bodega y a Contar bodega',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
