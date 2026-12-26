/* 86 · 205 · salir con pérdida sin respuesta: queda un solo URGENTE */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const r=await p.evaluate(()=>{S.avPrecio=[];var v={cajas:1,kg:0,gana:-95.67,min:3};perdPer86(v);var q=perdPideDe86(+S.chofHoy);q.t=Date.now()-11*60000;var x=perdPer86(v);return {x,av:S.avPrecio.filter(t=>/^URGENTE/.test(t)).length}});
ok(r.x==='tarde'&&r.av===1,'al salir sin respuesta queda un solo URGENTE',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
