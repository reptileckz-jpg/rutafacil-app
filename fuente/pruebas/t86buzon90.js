/* 90 · mapas: links de Google Maps con coordenadas rotas no abren (avisan), los buenos pasan;
   Google Maps nativo colgado se da por fallido y corre el respaldo; al volver internet se reintentan
   las calles. No toca dinero. */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);

let r=await p.evaluate(()=>({buena:coordOk90(19.5885,-96.9395),cero:coordOk90(0,0),
 roto:linkRoto90('https://www.google.com/maps/dir/?api=1&destination=undefined,undefined'),
 bueno:linkRoto90('https://www.google.com/maps/dir/?api=1&destination=19.5885,-96.9395'),
 texto:linkRoto90('https://www.google.com/maps/dir/?api=1&destination=Calle%205%20Banderilla')}));
ok(r.buena&&!r.cero,'coordenadas: la de Banderilla sí, 0,0 no',r);
ok(r.roto&&!r.bueno&&!r.texto,'links: roto se detecta, bueno y dirección en texto pasan',r);

r=await p.evaluate(()=>{var a=document.createElement('a');a.href='https://www.google.com/maps?q=null,null';a.textContent='Ir';document.body.appendChild(a);
 var ev=new MouseEvent('click',{bubbles:true,cancelable:true});a.dispatchEvent(ev);a.remove();
 return {frenado:ev.defaultPrevented,toast:(document.querySelector('.toast')||{}).textContent||''}});
ok(r.frenado&&/ubicación/.test(r.toast),'click en link roto: no abre y avisa que falta la ubicación',r);

r=await p.evaluate(()=>{window.__monta90=0;var f=window.mapaMonta;window.mapaMonta=function(){window.__monta90++};
 window.dispatchEvent(new Event('online'));window.mapaMonta=f;return window.__monta90});
ok(r>=1,'al volver el internet se reintentan las calles del mapa',r);

ok(errs.length===0,'sin errores de página',errs);
console.log(nOK+' OK · '+nF+' FAIL');await b.close();process.exit(nF?1:0)})();
