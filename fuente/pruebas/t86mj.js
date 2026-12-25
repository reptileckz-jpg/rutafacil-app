/* 86 · "Llegaste con …" abre la entrega de ese cliente y se quita cuando ya se le entregó */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='rep';var a=S.cli[0],c=S.cli[1];S.stops=[{c:c.id,done:false},{c:a.id,done:false}];S.mjLlega={c:a,k:0};
 var bt=document.createElement('button');bt.dataset.act='mjent';document.body.appendChild(bt);bt.click();return {cur:S.cur,cid:S.stops[S.cur].c,want:a.id}});
ok(r.cid===r.want,'abre la entrega del cliente correcto aunque haya cambiado de lugar',r);
r=await p.evaluate(()=>{var a=S.cli[0];S.stops.forEach(s=>{if(+s.c===+a.id)s.done=true});S.mjLlega={c:a,k:1};var h=mjLlegaHTML();return {h,ll:S.mjLlega}});
ok(r.h===''&&!r.ll,'ya entregado: la tarjeta se quita',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
