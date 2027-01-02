/* 101 · Reanudación en casa: --card sin definir dejaba Cierre/Cuadre blancos en oscuro,
   «1 pendientes» en los numeritos y sin content-visibility en renglones.
   El mapa nativo desarmado se corrige en MapaNativoActivity.java y se verifica en teléfono. */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>({
  css:B101.css101.join('\n'),
  card:getComputedStyle(document.documentElement).getPropertyValue('--card'),
  surface:getComputedStyle(document.documentElement).getPropertyValue('--surface')
}));
ok(/--card:var\(--surface\)/.test(r.css),'alias --card sigue al tema',r);
ok(!/content-visibility/.test(r.css)&&!/content-visibility:auto/.test(await p.evaluate(()=>[...document.querySelectorAll('style')].map(s=>s.textContent).join(' '))),'(unión) ningún renglón se deja sin dibujar: los textos se leen completos y la pantalla no brinca');
ok(errs.length===0,'sin errores de página',errs);
console.log(nOK+' OK · '+nF+' FAIL');await b.close();process.exit(nF?1:0)})();
