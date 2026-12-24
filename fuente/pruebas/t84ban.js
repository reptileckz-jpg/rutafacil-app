/* 84 · gasto por transferencia baja el banco; anularlo lo regresa */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(async()=>{S.role='admin';S.encOn=false;var b0=bancoSaldo(),c0=cajaEsp();S.gsheet={tipo:'Estacionamiento',monto:'100',nota:'',pago:'Transferencia',i:null};
 var bt=document.createElement('button');bt.dataset.act='gsave';document.body.appendChild(bt);bt.click();await new Promise(r=>setTimeout(r,120));var b1=bancoSaldo(),c1=cajaEsp();
 var i=S.gastos.length-1;anularPide('g',i,'x');S.anF.mot='Me equivoqué';anularHaz();return {b0,b1,b2:bancoSaldo(),c0,c1}});
ok(Math.abs(r.b0-r.b1-100)<0.01&&Math.abs(r.c0-r.c1)<0.01,'sale del banco y no de la caja',r);
ok(Math.abs(r.b2-r.b0)<0.01,'al anularlo regresa al banco',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
