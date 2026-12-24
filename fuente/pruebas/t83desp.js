/* 83 · "Después" en un urgente deja todos para después */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';S.popVisto={};S.popI=0;var bt=document.createElement('button');bt.dataset.act='popdesp';document.body.appendChild(bt);bt.click();return {v:S.popVisto.admin===iso(TODAY),h:popHTML()}});
ok(r.v&&!r.h,'ya no sale ninguna hoy',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
