/* 86 · aviso de fruta mala ya cobrada se quita solo */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';var c=S.choferes.filter(z=>z.puesto==='chofer')[0];var t='URGENTE: '+c.n+' no trajo 2 cajas con fruta mala del cambio a cliente · se le anotó faltante de '+money(900);S.avPrecio.push(t);S.faltantes=S.faltantes||[];var f={ch:c.id,m:900,fm66:1,pend:true,desc:true,fecha:iso(TODAY)};S.faltantes.push(f);var a=avisos().indexOf(t)>-1;f.pend=false;var b2=avisos().indexOf(t)>-1;return {a,b:b2}});
ok(r.a===true&&r.b===false,'sale mientras está pendiente y se quita cobrado',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
