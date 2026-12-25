/* 86 · anular mensualidad y gasto fijo */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const W=ms=>p.waitForTimeout(ms);
await p.evaluate(()=>{S.role='admin';S.encOn=false;S.aportes.push({t:'Ajuste',m:50000,f:iso(TODAY)});var v=S.veh.find(x=>x.cred);if(!v){v=S.veh[0];v.cred={mens:3300,pagados:0,plazo:12,monto:36000,ini:iso(TODAY)}}window._v=v;window._p0=num(v.cred.pagados);
 var bt=document.createElement('button');bt.dataset.act='credpag';bt.dataset.id=v.id;bt.dataset.ok='1';document.body.appendChild(bt);bt.click();render();document.querySelector('[data-act="pay85c"]').click()});
await W(80);
let r=await p.evaluate(()=>{var v=window._v,p1=num(v.cred.pagados),i=S.gastos.length-1,g=S.gastos[i];anularPide('g',i,'x');S.anF.mot='Me equivoqué de monto';anularHaz();return {p0:window._p0,p1,p2:num(v.cred.pagados),t:g.t,vid:g.vid86}});
ok(r.p1===r.p0+1&&r.p2===r.p0,'anular la mensualidad regresa el crédito',r);
await p.evaluate(()=>{S.fijos=S.fijos||[];S.fijos.push({n:'Renta prueba',m:1500,cada:'mes',dia:1});window._fi=S.fijos.length-1;var bt=document.createElement('button');bt.dataset.act='fijopag';bt.dataset.i=String(window._fi);bt.dataset.ok='1';document.querySelector('main').appendChild(bt);bt.click()});
await W(80);
r=await p.evaluate(()=>{var fx=S.fijos[window._fi],pg=fx.pag,i=S.gastos.map(g=>g.n).lastIndexOf('Renta prueba');anularPide('g',i,'x');S.anF.mot='Me equivoqué de monto';anularHaz();return {pg,i,des:fx.pag||null}});
ok(r.pg&&r.i>=0&&r.des===null,'anular el gasto fijo lo regresa a por pagar',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
