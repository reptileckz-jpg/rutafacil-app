/* 86 · el permiso de mayoreo vale solo para las cajas que se pidieron */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='rep';var ch=S.choferes.filter(x=>x.puesto==='chofer')[0];S.chofHoy=ch.id;var c=S.cli[0];var _c=curCli;curCli=function(){return c};
 mayPideL().push({c:c.id,ch:ch.id,f:iso(TODAY),t:Date.now(),est:'ok',R:1,M:0,pR:430,pM:0});S.d={R:1,M:0,may:true,pRm:430};var a=mayPideDe(c.id).est;S.d.R=2;var b2=mayPideDe(c.id).est,h=mayNotaHTML();curCli=_c;return {a,b2,h:/Pedir permiso/.test(h)&&/fue para 1 caja/.test(h)}});
ok(r.a==='ok','con la misma cantidad sigue el permiso',r);
ok(r.b2==='mas86'&&r.h,'con más cajas pide otro permiso',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
