/* 86 · anular un adelanto ya no se descuenta; adelanto sin caja pregunta */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
await p.evaluate(()=>{S.role='admin';S.encOn=false;S.aportes.push({t:'Ajuste',m:20000,f:iso(TODAY)});var c=S.choferes.filter(c=>c.puesto==='chofer')[0];window._c=c;S.adelantos=[];
 var i=document.createElement('input');i.id='adl_'+c.id;i.value='700';document.body.appendChild(i);var bt=document.createElement('button');bt.dataset.act='adelanto';bt.dataset.id=c.id;document.body.appendChild(bt);bt.click();var y=document.createElement('button');y.dataset.act='confok';document.body.appendChild(y);y.click()});
await p.waitForTimeout(80);
let r=await p.evaluate(()=>{var c=window._c,a=S.adelantos.filter(x=>+x.ch===+c.id&&x.pend);var i=S.gastos.findIndex(g=>/^Adelanto a /.test(g.n||'')&&g.ad86);anularPide('g',i,'x');S.anF.mot='No se hizo';anularHaz();return {n:a.length,linked:i>=0,pend:S.adelantos.filter(x=>+x.ch===+c.id&&x.pend).length}});
ok(r.n===1&&r.linked,'el adelanto y su gasto quedan ligados',r);ok(r.pend===0,'al anular el gasto, el adelanto ya no se descuenta',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
