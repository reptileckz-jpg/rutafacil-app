/* 86 · anular un gasto de ruta pagado con lo cobrado se le cobra al chofer */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';S.encOn=false;var c=S.choferes.filter(c=>c.puesto==='chofer')[0];S.faltantes=S.faltantes||[];var n0=S.faltantes.length;S.gastos.push({t:'Combustible de reparto',m:1057.5,n:c.n+' · Gasolina',caja:false,f:iso(TODAY)});var i=S.gastos.length-1;var c0=cajaEsp();anularPide('g',i,'x');S.anF.mot='No se hizo';anularHaz();var F=S.faltantes.slice(n0);return {n:F.length,m:F[0]&&F[0].m,ch:F[0]&&F[0].ch,want:c.id,dc:r2(cajaEsp()-c0)}});
ok(r.n===1&&r.m===1057.5&&r.ch===r.want,'se le anota el faltante al chofer',r);ok(r.dc===0,'la caja no cambia',r);
r=await p.evaluate(()=>{var c=S.choferes.filter(c=>c.puesto==='chofer')[0];var n0=S.faltantes.length;var ci=nbRGet(c.id,'cierre')||{};ci.sent=true;nbRSet(c.id,'cierre',ci);S.gastos.push({t:'Combustible de reparto',m:300,n:c.n+' · Gasolina',caja:false,tmp:1,f:iso(TODAY)});anularPide('g',S.gastos.length-1,'x');S.anF.mot='No se hizo';anularHaz();return S.faltantes.length-n0});
ok(r===1,'gasolina de la ruta de hoy con cierre mandado: también se le anota',r);
r=await p.evaluate(()=>{var c=S.choferes.filter(c=>c.puesto==='chofer')[0];var n0=S.faltantes.length;var ci=nbRGet(c.id,'cierre')||{};ci.sent=false;nbRSet(c.id,'cierre',ci);S.gastos.push({t:'Combustible de reparto',m:200,n:c.n+' · Gasolina',caja:false,tmp:1,f:addD121(iso(TODAY),-1)});anularPide('g',S.gastos.length-1,'x');S.anF.mot='No se hizo';anularHaz();return S.faltantes.length-n0});
ok(r===1,'gasolina de ayer anulada hoy: también se le anota',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
