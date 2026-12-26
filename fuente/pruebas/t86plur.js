/* 86 · 189 · plurales con 1 */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const r=await p.evaluate(()=>[pl86('Faltan 1 caja de roatán'),pl86('Apartado para pedidos de hoy: 1 cajas'),pl86('Entregó sus 1 ticket'),pl86('Faltan 11 cajas'),pl86('$1 cajas'),pl86('Llevas 21 cajas'),pl86('1 vacías')]);
ok(r[0]==='Falta 1 caja de roatán'&&r[1]==='Apartado para pedidos de hoy: 1 caja'&&r[2]==='Entregó su ticket'&&r[6]==='1 vacía','corrige "1 cajas", "Faltan 1" y "sus 1 ticket"',r);
ok(r[3]==='Faltan 11 cajas'&&r[5]==='Llevas 21 cajas','no toca 11 ni 21',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
