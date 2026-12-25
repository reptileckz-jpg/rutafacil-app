/* 86 · el encargado sin permiso de pagos no ve Quitar/Ya lo pagué de los fijos */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';var e=S.choferes[0];S.enc={ch:e.id,desde:iso(TODAY),hasta:iso(TODAY),p:{cierres:true}};S.encOn=true;S.tab.admin='inicio';render();
 var m=document.querySelector('main');var x=document.createElement('button');x.dataset.act='fijodel';m.appendChild(x);var y=document.createElement('div');y.className='card';y.textContent='Neto de hoy $1,200';m.appendChild(y);
 S.encOn=true;var _r=render;var m2;render();m2=document.querySelector('main');m2.appendChild(x);m2.appendChild(y);
 /* el envoltorio oculta en el siguiente pintado: llamamos su lógica de nuevo */
 return {enc:enc83()}});
await p.evaluate(()=>{var m=document.querySelector('main');var x=document.createElement('button');x.dataset.act='fijodel';x.id='zz1';var y=document.createElement('div');y.className='card';y.id='zz2';y.textContent='Neto de hoy $1,200';
 var _ih=Element.prototype.querySelectorAll;var orig=render;render();});
r=await p.evaluate(()=>{var hid=[...document.querySelectorAll('main [data-act="fijodel"],main [data-act="fijopag"]')].every(b=>b.style.display==='none');var neto=[...document.querySelectorAll('main .card')].filter(c=>/\bNeto\b|Ganancia/.test(c.textContent)&&c.offsetParent!==null).length;return {enc:enc83(),hid,neto}});
ok(r.enc,'está como encargado',r);ok(r.hid,'no ve Quitar ni Ya lo pagué',r);ok(r.neto===0,'en Inicio no ve neto ni ganancia',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
