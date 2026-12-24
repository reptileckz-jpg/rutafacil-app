/* 82 · al chofer le llega aviso cuando le pagan, también si es $0 */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';var ch=S.choferes[0].id;S.rutaAv={};S.pagosSueldo=(S.pagosSueldo||[]).concat([{ch:ch,f:iso(TODAY),m:0,n:'Semana al hoy'},{ch:ch,f:iso(TODAY),m:500,n:'Aguinaldo 2026'}]);render();render();return S.rutaAv[ch]||[]});
ok(r.length===2&&/no recibes dinero/.test(r[0])&&/500/.test(r[1]),'le llegan los dos avisos, una sola vez',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
