/* 86 · adelantos: sin caja ni banco no se da; los anulados antes de actualizar ya no se descuentan */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';S.encOn=false;var c=S.choferes.filter(c=>c.puesto==='chofer')[0];S.adelantos=[];var m=r2(cajaEsp()+bancoSaldo()+5000);
 var i=document.createElement('input');i.id='adl_'+c.id;i.value=String(m);document.body.appendChild(i);var bt=document.createElement('button');bt.dataset.act='adelanto';bt.dataset.id=c.id;bt.dataset.ok='1';document.body.appendChild(bt);bt.click();return S.adelantos.length});
ok(r===0,'sin caja ni banco no se da el adelanto',r);
r=await p.evaluate(()=>{var c=S.choferes.filter(c=>c.puesto==='chofer')[0];S.adMig86=null;S.adelantos=[{ch:c.id,m:700,pend:true}];S.anulados=S.anulados||[];S.anulados.push({tipo:'g',item:{t:'Sueldos',m:700,n:'Adelanto a '+c.n},motivo:'No se hizo',f:iso(TODAY)});render();return S.adelantos[0].pend});
ok(r===false,'un adelanto anulado antes de actualizar ya no se descuenta',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
