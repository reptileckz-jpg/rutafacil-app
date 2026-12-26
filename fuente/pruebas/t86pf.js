/* 86 · 210 · el permiso de fiar creado en el asistente lleva monto, deuda y límite */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const r=await p.evaluate(()=>{S.role='rep';var c=S.cli[0];c.lim=200;c.cred=249;window.entregaCalc=()=>({c:c,quedaEntrega:450});S.permisos=[{c:c.id,ch:+S.chofHoy,est:'pend',f:iso(TODAY)}];render();var x=S.permisos[0];return [x.m86,x.lim86,x.deb86]});
ok(r[0]===450&&r[1]===200&&r[2]===249,'monto, límite y deuda',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
