/* 86 · 188 · al recibir con una caja menos ya no dice "Todo cuadra ✓" */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const r=await p.evaluate(()=>{S.role='admin';window.rcDebe=()=>({R:2,M:1,V:3,efe:100});var o={};S.rcv={p:3,R:'1',M:'1',V:'3',E:'100',est:{}};var d=document.createElement('div');d.innerHTML=rcHTML();o.menos=d.textContent;
 S.rcv={p:3,R:'2',M:'1',V:'3',E:'100',est:{}};d.innerHTML=rcHTML();o.igual=d.textContent;return o});
ok(/falta 1 caja llena/.test(r.menos)&&!/Todo cuadra/.test(r.menos),'dice que falta 1 caja llena',r.menos.slice(0,120));
ok(/Todo cuadra/.test(r.igual),'si está completo sigue diciendo "Todo cuadra ✓"',r.igual.slice(0,80));
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
