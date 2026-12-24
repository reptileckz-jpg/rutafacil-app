/* 83 · el encargado sin permiso de precio no lo puede cambiar */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{var e=S.choferes.filter(c=>c.puesto==='chofer')[0];S.role='admin';S.enc={ch:e.id,desde:iso(TODAY),hasta:iso(TODAY),p:{cierres:true}};S.encOn=true;var p0=S.precio.R;
 var i=document.createElement('input');i.dataset.bind='precio.R';i.value='291';document.body.appendChild(i);i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}));return {p0:p0,p1:S.precio.R}});
ok(String(r.p0)===String(r.p1),'el precio no cambia',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
