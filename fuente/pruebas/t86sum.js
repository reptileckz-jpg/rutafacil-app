/* 86 · 161 · con letra grande, el texto a la derecha de un desplegable no queda de una letra por renglón */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage({viewport:{width:360,height:780}});const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const r=await p.evaluate(()=>{document.documentElement.style.fontSize='150%';document.body.style.fontSize='150%';var d=document.createElement('details');d.className='card';d.innerHTML='<summary><b>Cambio por fruta en mal estado</b><span class="lbl">si regresó plátano feo</span></summary>';document.querySelector('main').prepend(d);var l=d.querySelector('.lbl').getBoundingClientRect();return {w:Math.round(l.width),h:Math.round(l.height)}});
ok(r.w>60&&r.h<120,'"si regresó plátano feo" se lee en renglones normales',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
