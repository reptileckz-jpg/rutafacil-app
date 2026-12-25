/* 86 · bienes: vale hoy se calcula solo si no se escribió */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{var b={id:999,tipo:'tel',n:'Cel',costo:3000,f:addD118(iso(TODAY),-548),valor:''};var a=valAuto86(b);b.valor='2000';var m=valAuto86(b);return {a,m}});
ok(r.a>1400&&r.a<1600&&r.m===null,'año y medio de un celular de $3,000 ≈ $1,500 y se respeta el escrito',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
