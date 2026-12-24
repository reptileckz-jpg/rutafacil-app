/* 82 · crédito: día 31 no se brinca meses; plazo 48 no sale 49 */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{var c={tasa:14,mens:12160,pagados:3,fin:445000,primer:'2027-01-31',dia:31,plazo:48};var I=credInfo(c);
 var P=430000,rr=14/1200,n=48,M=Math.round(P*rr/(1-Math.pow(1+rr,-n)));var c2={tasa:14,mens:M,pagados:0,fin:P,primer:'2027-01-31',dia:31,plazo:48};var J=credInfo(c2);
 return {prox:iso(I.prox),tot:J.total,M:M}});
ok(r.prox==='2027-04-30','después de marzo el siguiente es el 30 de abril',r);
ok(r.tot===48,'plazo de 48 con mensualidad redondeada da 48',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
