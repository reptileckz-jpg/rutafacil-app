/* 86 · estado de cuenta del proveedor: lo pagado al registrar la carga sí sale */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{var n=null,L;for(var c of S.cargas){var P=provParts(c);if(P.length){n=P[0][0];break}}if(!n)return {n};L=provSuelto86(n);var tot=sum(provCargas(n),x=>x.fruta),lis=0;S.cargas.forEach(c=>(c.pagos||[]).forEach(p=>{if(p.prov===n)lis+=num(p.m)}));var su=sum(L,x=>x.m);var man=sum(S.prov.filter(p=>p.n===n),p=>p.tot-p.ab);return {n,dif:r2(tot-lis-su+man-provSaldo(n)),h:/psu86/.test(provEstadoHTML(n))||!L.length}});
ok(r.n&&Math.abs(r.dif)<0.5&&r.h,'cargas − pagos listados = saldo',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
