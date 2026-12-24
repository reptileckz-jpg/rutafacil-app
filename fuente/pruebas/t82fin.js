/* 82 · el finiquito descuenta el aguinaldo dado a cuenta */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{var c=S.choferes.filter(x=>!esAdm(x))[0];c.baja118=iso(TODAY);var a=finiq118(c);var an=TODAY.getFullYear();c.aguiP36={};c.aguiP36[an]=[{m:Math.min(100,a.ag/2),f:iso(TODAY)}];var b=finiq118(c);return {a:a,b:b,ya:c.aguiP36[an][0].m}});
ok(r.a.ag>0&&Math.abs(r.b.ag-(r.a.ag-r.ya))<0.01&&Math.abs(r.b.tot-(r.a.tot-r.ya))<0.01,'resta lo ya dado y el total baja lo mismo',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
