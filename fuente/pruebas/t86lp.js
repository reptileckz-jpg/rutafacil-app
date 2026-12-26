/* 86 · 199 · el mayoreo propuesto no viene con pérdida y el precio grande se puede escribir */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const r=await p.evaluate(()=>{var c=S.cargas.filter(x=>x.kgR>0&&x.pR>0&&x.cajas>0).pop();S.lp=null;S.mayP={R:1,M:0.1};var l=lpSt(c),k=cC(c);var h=bigPrecio('Precio de hoy',k.costoCaja,'R',5,'caja',30);
 return {mR:+l.mR,cost:k.costoCaja,inp:/<input class="cnt"[^>]*data-bind="lp.R"/.test(h)}});
ok(r.mR>=r.cost,'el mayoreo propuesto no baja del costo',r);
ok(r.inp,'el número grande es una casilla para escribir',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
