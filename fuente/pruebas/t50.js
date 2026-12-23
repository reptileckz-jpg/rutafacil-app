/* 50 · con la pantalla del precio, lo de atrás no recibe toques; el botón responde aunque no llegue el click; rastro de toques */
const {chromium,devices}=require('playwright');let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
(async()=>{const b=await chromium.launch();const errs=[];
async function nueva(){const p=await (await b.newContext({...devices['Pixel 7']})).newPage();p.on('pageerror',e=>errs.push(String(e)));
 await p.addInitScript(()=>{window.__pnTest=1;window.__pr24Test=1});await p.goto('file:///mnt/user-data/outputs/platanos-primera-vez.html');await p.waitForTimeout(900);
 await p.evaluate(()=>{var U=S.setup;U.veh=[{n:'NP300',pl:'A1',plEdo:'Baja California',comb:'Gasolina',img:0,odo:1000}];U.per=[{n:'Danu',puesto:'chofer',tel:'1'}];U.cli=[{n:'C1',a:'x',tel:'1',dias:[0,1,2,3,4,5,6],cred:0,vac:0,ch:'0'}];U.prov=[];S.precio.R=250;S.precio.M=180;suAplicar();S.mayMin={R:'240',M:'170'};
  try{localStorage.removeItem(PR24.k)}catch(e){}S.tutVisto={admin:true,rep:true};S.popVisto={};S.popI=0;S.role='admin';S.pinOk[pinKey()]=true;S.precio.conf='';S.tab.admin='inicio';S.veh.find(v=>!v.baja).fuera={falla:'Llanta'};render()});
 await p.waitForTimeout(700);return p}
let p=await nueva();
let r=await p.evaluate(()=>({pr:!!document.getElementById('pr24ov'),root:document.getElementById('root').inert,ov:document.getElementById('pr24ov').inert,html:document.documentElement.classList.contains('bloq50')}));
ok(r.pr&&r.root&&!r.ov&&r.html,'con el precio, lo de atrás queda bloqueado y el precio no',r);
r=await p.evaluate(()=>{var n=0,f=e=>{if(!e.target.closest('#pr24ov'))n++};window.addEventListener('click',f,true);var m=document.querySelector('main [data-act]');if(m)m.click();var y0=scrollY;window.scrollBy(0,300);var y1=scrollY;window.removeEventListener('click',f,true);return {y0,y1}});
ok(r.y0===r.y1,'la página de atrás no se mueve',r);
await p.tap('#pr24ov [data-act="pr24ayer"]');await p.waitForTimeout(500);
r=await p.evaluate(()=>({pr:!!document.getElementById('pr24ov'),root:document.getElementById('root').inert,html:document.documentElement.classList.contains('bloq50'),conf:S.precio.conf===iso(TODAY),pop:!!document.querySelector('[aria-label="Aviso urgente"]')}));
ok(!r.pr&&!r.root&&!r.html&&r.conf&&r.pop,'al cerrar el precio se desbloquea y sale el urgente',r);
r=await p.evaluate(()=>T50.L.join('\n'));ok(/toque .*pr24ayer/.test(r)&&/click .*pr24ayer/.test(r),'queda el rastro del toque y del click',r.slice(-200));
await p.close();
/* el celular se come el click: solo llega pointerup */
p=await nueva();
r=await p.evaluate(()=>new Promise(res=>{window.addEventListener('click',e=>{if(e.isTrusted&&e.target.closest('#pr24ov')){e.stopImmediatePropagation();e.preventDefault()}},true);var b=document.querySelector('#pr24ov [data-act="pr24x"]');var R=b.getBoundingClientRect();
 b.dispatchEvent(new PointerEvent('pointerup',{bubbles:true,clientX:R.left+5,clientY:R.top+5}));setTimeout(()=>res({pr:!!document.getElementById('pr24ov'),root:document.getElementById('root').inert}),600)}));
ok(!r.pr&&!r.root,'si no llega el click, el botón responde igual',r);await p.close();
/* el toque le llega a otra cosa (lo de atrás) aunque el dedo estaba sobre "Está bien, el de ayer" */
p=await nueva();
r=await p.evaluate(()=>new Promise(res=>{var b=document.querySelector('#pr24ov [data-act="pr24ayer"]');var R=b.getBoundingClientRect(),x=R.left+R.width/2,y=R.top+R.height/2;
 window.dispatchEvent(new PointerEvent('pointerdown',{clientX:x,clientY:y}));document.body.dispatchEvent(new PointerEvent('pointerup',{bubbles:true,clientX:x,clientY:y}));
 setTimeout(()=>res({pr:!!document.getElementById('pr24ov'),conf:S.precio.conf===iso(TODAY),t:T50.L.slice(-3).join(' | ')}),600)}));
ok(!r.pr&&r.conf,'si el toque se desvía, cuenta el botón que estaba bajo el dedo',r);await p.close();
/* el celular no puede guardar la marca (almacenamiento lleno): la ventana no regresa sola */
for(const a of ['pr24cam','pr24x']){p=await nueva();
 r=await p.evaluate(a=>new Promise(res=>{var o=Storage.prototype.setItem;Storage.prototype.setItem=function(){throw new DOMException('lleno','QuotaExceededError')};document.querySelector('#pr24ov [data-act="'+a+'"]').click();render();setTimeout(()=>{render();Storage.prototype.setItem=o;res({pr:!!document.getElementById('pr24ov')})},400)}),a);
 ok(!r.pr,'con el almacenamiento lleno, "'+a+'" no hace que la ventana regrese',r);await p.close()}
r=await b.newPage().then(async q=>{await q.addInitScript(()=>{window.__pnTest=1});await q.goto('file:///mnt/user-data/outputs/platanos-primera-vez.html');await q.waitForTimeout(800);const n=await q.evaluate(()=>{S.role='admin';S.pinOk[pinKey()]=true;render();return FALLO77.n});await q.close();return n});ok(r===0,'la app dibuja sin fallas',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
