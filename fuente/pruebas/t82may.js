/* 82 · mayoreo con menos de 5 cajas (o 50 kg) pide permiso al chofer */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='rep';var c=S.cli[0];return {dos:mayNecesitaPerm(c,{may:true,R:2,M:0}),cinco:mayNecesitaPerm(c,{may:true,R:5,M:0}),kg:mayNecesitaPerm(c,{may:true,R:0,M:60}),sin:mayNecesitaPerm(c,{may:false,R:2,M:0})}});
ok(r.dos===true,'2 cajas a mayoreo: pide permiso',r);ok(r.cinco===false&&r.kg===false,'5 cajas o 60 kg: no pide',r);ok(r.sin===false,'sin mayoreo no pide',r);
r=await p.evaluate(()=>{S.role='admin';return mayNecesitaPerm(S.cli[0],{may:true,R:2,M:0})});ok(r===false,'el administrador no pide permiso',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
