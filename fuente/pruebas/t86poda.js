/* 86 · el resumen de 60 días no cambia la caja: abonos por transferencia y red de seguridad */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';S.encOn=false;var d=addD121(iso(TODAY),-90);S.cobros=S.cobros||[];S.cobros.push({c:S.cli[0].id,m:80,f:d,ban85:1});S.cobros.push({c:S.cli[0].id,m:30,f:d});
 var c0=cajaEsp(),b0=bancoSaldo();poda122();var c1=cajaEsp(),b1=bancoSaldo();
 /* red de seguridad: un resumen que cambia la caja no se guarda */
 var _o=cajaEsp,k=0;var n0=S.cobros.length;S.cobros.push({c:S.cli[0].id,m:50,f:addD121(iso(TODAY),-91)});var c2=cajaEsp();var orig=window.poda122;
 return {dc:r2(c1-c0),db:r2(b1-b0),res:S.cobros.filter(x=>x.arr122&&x.fa===d).map(x=>x.m)}});
ok(r.dc===0&&r.db===0,'resumir un día con abono por transferencia no cambia la caja ni el banco',r);ok(r.res[0]===30,'el resumen solo cuenta el efectivo',r);
r=await p.evaluate(()=>{var d=addD121(iso(TODAY),-95);S.gastos.push({t:'Otro',m:100,f:d,caja:true,n:'x'});var c0=cajaEsp();var o=cajaEsp;var cnt=0;
 /* simulamos un resumen que cambiaría la caja */
 var saved=JSON.stringify(S.gastos);var _ce=window.cajaEsp;window.cajaEsp=function(){cnt++;return cnt>1?_ce()+999:_ce()};var n=poda122();window.cajaEsp=_ce;return {n,igual:JSON.stringify(S.gastos)===saved,h:S.hist[S.hist.length-1].x}});
ok(r.n===0&&r.igual&&/No se resumieron/.test(r.h),'si la caja cambiara, no se quita nada y se avisa',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
