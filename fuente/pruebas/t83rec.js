/* 83 · lo contado en la recepción no se borra al volver a dibujar */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.recep=null;var m=document.querySelector('main');m.insertAdjacentHTML('beforeend',recepCard(cierreRes()));var el=document.getElementById('rcM');el.value='20';el.dispatchEvent(new Event('input',{bubbles:true}));
 var o=render;return 1});
r=await p.evaluate(()=>{var mk=()=>{if(!document.getElementById('rcM'))document.querySelector('main').insertAdjacentHTML('beforeend',recepCard(cierreRes()))};
 var _r=render;render=function(){var x=_r.apply(this,arguments);return x};var R0=window.render;
 /* simula que la pantalla de recepción se vuelve a dibujar */
 var base=_rdR83;_rdR83=function(){var x=base.apply(this,arguments);mk();return x};render();var v=document.getElementById('rcM').value;_rdR83=base;return v});
ok(r==='20','después de redibujar sigue el 20 que escribió',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
