/* 86 · ficha del cliente con últimas compras */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{var c=S.cli[0];S.rutasHist=S.rutasHist||[];S.rutasHist.push({f:addD118(iso(TODAY),-2),ch:1,log:[{c:c.id,R:3,M:0,total:1350,pago:1000}]});S.fiTab=S.fiTab||{};S.fiTab['cli:'+c.id]='vis';var h=fiCli({t:'cli',id:c.id});return {a:/Últimas compras/.test(h),b:/fió \$350/.test(h),tg:tagPago({dp:null,compras:3})}});
ok(r.a&&r.b&&r.tg==='Paga de contado','compras en la ficha y etiqueta',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
