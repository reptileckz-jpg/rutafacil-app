/* 86 · una ruta guardada dos veces se deja una sola y la caja no cuenta doble */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';S.atr93=null;var d1=addD121(iso(TODAY),-3),d2=addD121(iso(TODAY),-1);var lg=[{c:S.cli[0].id,R:1,M:0,total:450,pago:450,h:'10:00'}];var reg={rec:450};
 S.rutasHist=[{f:d1,ch:ADM85,log:JSON.parse(JSON.stringify(lg)),enviado:true,res:{},cierreReg82:reg},{f:d2,ch:ADM85,log:JSON.parse(JSON.stringify(lg)),enviado:true,res:{},cierreReg82:reg,rescate86:1}];
 var c0=cajaEsp();render();var c1=cajaEsp();var L=S.rutasHist.filter(e=>+e.ch===+ADM85);return {c0,c1,n:L.length,f:L[0]&&L[0].f,d2,dup:(S.dup86||[]).length}});
ok(r.n===1&&r.f===r.d2&&r.dup===1,'queda una sola ruta, con la fecha de la ruta',r);ok(r.c1<=r.c0,'la caja no sube',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
