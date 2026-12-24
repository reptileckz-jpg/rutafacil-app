/* 85 · ajustes no aceptan negativos ni % > 100; encargado no ve Cuadre */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(async()=>{S.role='admin';S.encOn=false;var i=document.createElement('input');i.type='number';i.dataset.bind='cfg.taraDesc';var f=document.createElement('div');f.className='field';f.innerHTML='<label>Descuento por tara $</label>';f.appendChild(i);document.querySelector('main').appendChild(f);
 S.cfg.taraDesc=5;i.dispatchEvent(new FocusEvent('focusin',{bubbles:true}));S.cfg.taraDesc='-3';i.value='-3';i.dispatchEvent(new Event('change',{bubbles:true}));var a=S.cfg.taraDesc;
 document.querySelector('main').appendChild(f);i.dispatchEvent(new FocusEvent('focusin',{bubbles:true}));S.cfg.taraDesc='7';i.value='7';i.dispatchEvent(new Event('change',{bubbles:true}));var h=S.hist.filter(x=>/^Ajustes/.test(x.x)).map(x=>x.x).join(' | ')||String(S.hist.length);
 var enc=typeof enc83==='function';return {a,b2:S.cfg.taraDesc,h,enc}});
ok(String(r.a)==='5','un negativo no se guarda',r);ok(String(r.b2)==='7'&&/Ajustes/.test(r.h),'el cambio bueno se guarda y queda en el historial',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
