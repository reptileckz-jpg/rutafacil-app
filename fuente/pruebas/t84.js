/* 84 · borrar gasto guardado, abono a capital de más, anular abono regresa la deuda */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';S.gastos.push({t:'Estacionamiento',m:100,f:iso(TODAY)});var i=S.gastos.length-1;S.gsheet={i:i,tipo:'Estacionamiento'};
 var bt=document.createElement('button');bt.dataset.act='gxdel';bt.dataset.i=i;document.body.appendChild(bt);bt.click();return {anF:S.anF&&S.anF.tipo,i:S.anF&&S.anF.i}});
ok(r.anF==='g','"Borrar" en un gasto guardado pide anularlo',r);
r=await p.evaluate(()=>{S.modal=null;S.anF=null;var v=(S.veh||[]).filter(x=>x.cred)[0];if(!v)return {no:1};var sd=credInfo(v.cred).saldo;
 var inp=document.createElement('input');inp.id='cx'+v.id;inp.value=String(sd+5000);document.body.appendChild(inp);var g0=S.gastos.length;
 var bt=document.createElement('button');bt.dataset.act='credext';bt.dataset.id=v.id;document.body.appendChild(bt);bt.click();return {sd:sd,g:S.gastos.length-g0,val:+inp.value}});
ok(r.g===0&&Math.abs(r.val-r.sd)<0.01,'no acepta abonar más de lo que se debe',r);
r=await p.evaluate(()=>{var v=(S.veh||[]).filter(x=>x.cred)[0];var s0=credInfo(v.cred).saldo;v.cred.extras=(v.cred.extras||[]).concat([{m:1000,f:iso(TODAY)}]);S.gastos.push({t:'Abono a capital de vehículo',m:1000,n:v.n,f:iso(TODAY)});
 var s1=credInfo(v.cred).saldo;anularPide('g',S.gastos.length-1,'abono');S.anF.mot='Me equivoqué';anularHaz();return {s0:s0,s1:s1,s2:credInfo(v.cred).saldo,an:(v.cred.extrasAnul84||[]).length}});
ok(Math.abs(r.s2-r.s0)<0.01&&r.s1<r.s0&&r.an===1,'anular el abono regresa la deuda',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
