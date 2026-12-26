/* 86 · 209 · "se vendieron y no se guardó" sin que sobre el dinero: se le anota al chofer */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const f=(E)=>p.evaluate((E)=>{S.role='admin';S.recep=null;S.precio.R=450;S.cierre.res=Object.assign({},S.cierre.res||{},{reg:1,regK:0,V:0,efectivo:330});S.rcv={E:String(E)};var n0=(S.ventaNoReg86||[]).length,f0=S.faltantes.length;
 recAplicar({R:0,M:0,V:0},'vendio86');return {vnr:(S.ventaNoReg86||[]).length-n0,fal:S.faltantes.slice(f0).map(x=>x.m)}},E);
let r=await f(330);ok(r.vnr===0&&r.fal.length===1,'si no sobró el dinero se le anota al chofer',r);
r=await f(780);ok(r.vnr===1&&r.fal.length===0,'si sobró, cuenta como venta no guardada',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
