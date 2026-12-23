/* 49 · Precio de hoy + aviso urgente: una ventana a la vez; "Cambiar el precio" se ve; "el de ayer" no se salta el urgente */
const {chromium}=require('playwright');let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
(async()=>{const b=await chromium.launch();const errs=[];
async function nueva(){const p=await (await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true})).newPage();p.on('pageerror',e=>errs.push(String(e)));
 await p.addInitScript(()=>{window.__pnTest=1;window.__pr24Test=1});await p.goto('file:///mnt/user-data/outputs/platanos-primera-vez.html');await p.waitForTimeout(900);
 await p.evaluate(()=>{var U=S.setup;U.veh=[{n:'NP300',pl:'A1',plEdo:'Baja California',comb:'Gasolina',img:0,odo:1000}];U.per=[{n:'Danu',puesto:'chofer',tel:'1'}];U.cli=[{n:'C1',a:'x',tel:'1',dias:[0,1,2,3,4,5,6],cred:0,vac:0,ch:'0'}];U.prov=[];S.precio.R=250;S.precio.M=180;suAplicar();S.mayMin={R:'240',M:'170'};
  try{localStorage.removeItem(PR24.k)}catch(e){}S.tutVisto={admin:true,rep:true};S.popVisto={};S.popI=0;S.role='admin';S.pinOk[pinKey()]=true;S.precio.conf='';S.tab.admin='inicio';S.veh.find(v=>!v.baja).fuera={falla:'Llanta'};render()});
 await p.waitForTimeout(700);return p}
const st=p=>p.evaluate(()=>({pr:!!document.getElementById('pr24ov'),pop:[...document.querySelectorAll('[aria-label="Aviso urgente"]')].map(x=>x.innerText.replace(/\n/g,' | ').slice(0,50)),conf:S.precio.conf===iso(TODAY),ed:!!(S.dOpen||{}).preciodia}));
let p=await nueva(),r=await st(p);
ok(r.pr&&r.pop.length===0,'sale solo la pantalla del precio (el urgente espera)',r);
await p.tap('#pr24ov [data-act="pr24ayer"]');await p.waitForTimeout(500);r=await st(p);
ok(!r.pr&&r.conf&&r.pop.length===1&&/fuera de servicio/.test(r.pop[0]),'"Está bien, el de ayer": queda el precio y luego sale el urgente (no se lo salta)',r);
await p.tap('[aria-label="Aviso urgente"] [data-act="popdesp"]');await p.waitForTimeout(500);r=await st(p);ok(!r.pr&&r.pop.length===0,'"Después" en el urgente lo cierra',r);await p.close();
p=await nueva();await p.tap('#pr24ov [data-act="pr24cam"]');await p.waitForTimeout(500);r=await st(p);
const vis=await p.evaluate(()=>{var c=document.querySelector('main [data-act="precioconf"]');c=c&&c.closest('.card');if(!c)return null;var R=c.getBoundingClientRect(),y=Math.max(R.top+20,20),el=document.elementFromPoint(R.left+R.width/2,y);return !!(el&&c.contains(el))});
ok(!r.pr&&r.pop.length===0&&r.ed&&vis,'"Cambiar el precio": se abre la tarjeta del precio y nada la tapa',{r,vis});
await p.evaluate(()=>{var b=document.querySelector('main [data-act="precioconf"]');b&&b.click()});await p.waitForTimeout(500);r=await st(p);
ok(r.conf&&r.pop.length===1,'al fijar el precio sale el urgente',r);await p.close();
p=await nueva();await p.tap('#pr24ov [data-act="pr24x"]');await p.waitForTimeout(500);r=await st(p);
ok(!r.pr&&r.pop.length===1,'"Después" en el precio: sale el urgente',r);await p.close();
r=await b.newPage().then(async q=>{await q.addInitScript(()=>{window.__pnTest=1});await q.goto('file:///mnt/user-data/outputs/platanos-primera-vez.html');await q.waitForTimeout(800);const n=await q.evaluate(()=>{S.role='admin';S.pinOk[pinKey()]=true;render();return FALLO77.n});await q.close();return n});ok(r===0,'la app dibuja sin fallas',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
