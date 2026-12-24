/* 82 · el precio no cambia mientras el dueño lo escribe; se guarda al salir del cuadro; un redibujo no lo borra */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage({viewport:{width:412,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
await p.evaluate(()=>{S.role='admin';S.pinOk[pinKey()]=true;S.precio.R=260;S.precio.conf=iso(TODAY);S.popVisto={admin:iso(TODAY),cont:iso(TODAY)};S.avPrecio=[];S.modal=null;S.tab.admin='inicio';S.dOpen.preciodia=true;render()});
let has=await p.evaluate(()=>!!document.querySelector('main [data-bind="precio.R"]'));
if(!has){await p.evaluate(()=>{var b=document.querySelector('main [data-act="precioed"]');if(b)b.click()});await p.waitForTimeout(200)}
has=await p.evaluate(()=>!!document.querySelector('main [data-bind="precio.R"]'));ok(has,'está el cuadro del precio');
const num=x=>+String(x).replace(/[^0-9.]/g,'');const sel='main [data-bind="precio.R"]';await p.click(sel);await p.fill(sel,'');await p.keyboard.type('2');await p.waitForTimeout(60);
let r=await p.evaluate(()=>S.precio.R);ok(num(r)===260,'con "2" escrito el precio sigue en 260',r);
await p.keyboard.type('7');await p.evaluate(()=>render());await p.waitForTimeout(60);
r=await p.evaluate(s=>({v:document.querySelector(s).value,f:document.activeElement===document.querySelector(s),R:S.precio.R}),sel);
ok(/27/.test(r.v)&&r.f&&num(r.R)===260,'si se redibuja la pantalla, lo escrito se conserva y sigue escribiendo',r);
await p.keyboard.type('0');await p.keyboard.press('Enter');await p.waitForTimeout(80);
r=await p.evaluate(()=>S.precio.R);ok(num(r)===270,'al terminar se guarda 270',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
