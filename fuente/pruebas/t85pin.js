/* 85 · PIN: un toque marca un solo número aunque el clic de Android llegue tarde (más de 800 ms) */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///mnt/user-data/outputs/platanos-primera-vez.html');await p.waitForTimeout(900);
await p.evaluate(()=>{var bv=document.getElementById('bienv');if(bv)bv.remove();S.setup.fin=true;S.setup.bienv=true;S.pins['a:'+S.adminYo]='4862';S.role='admin';S.pinOk={};pinEntrar();render()});await p.waitForTimeout(300);
let r=await p.evaluate(async()=>{var bt=document.querySelector('#pinov [data-act="pind"][data-v="4"]');bt.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}));await new Promise(r=>setTimeout(r,900));
 var bt2=document.querySelector('#pinov [data-act="pind"][data-v="4"]');bt2.click();await new Promise(r=>setTimeout(r,50));return _pin.v});
ok(r==='4','el clic tardío no marca un segundo número',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
