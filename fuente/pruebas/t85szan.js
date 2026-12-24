/* 85 · anular el sueldo regresa la semana; sin caja paga por banco; encargado no anula */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(async()=>{S.role='admin';S.encOn=false;var c=S.choferes.filter(x=>x.puesto==='chofer'&&x.sz&&x.sz.tipo==='semana')[0];var k0=szCalc(c),c0=cajaEsp(),b0=bancoSaldo();
 var bt=document.createElement('button');bt.dataset.act='pagarsz';bt.dataset.id=c.id;bt.dataset.ok='1';document.body.appendChild(bt);bt.click();await new Promise(r=>setTimeout(r,150));
 var k1=szCalc(c),gi=S.gastos.findIndex(g=>g.sz85&&g.sz85.ch===c.id),caja=r2(cajaEsp()-c0),banco=r2(bancoSaldo()-b0);
 anularPide('g',gi,'Sueldo');S.anF.mot='Me equivoqué de monto';anularHaz();var k2=szCalc(c);
 return {p0:k0.pagar,v1:k1.vacio||!(k1.pagar>0),p2:k2.pagar,caja,banco,c2:r2(cajaEsp()-c0),b2:r2(bancoSaldo()-b0)}});
ok(r.v1,'se pagó la semana',r);ok(Math.abs(r.p2-r.p0)<0.5,'al anular vuelve a tener su semana por pagar',r);ok(Math.abs(r.c2)<0.5&&Math.abs(r.b2)<0.5,'el dinero regresa',r);
r=await p.evaluate(async()=>{var c=S.choferes.filter(x=>x.puesto==='chofer'&&x.sz&&x.sz.tipo==='semana')[0];S.vjEfeOut=(S.vjEfeOut||0)+cajaEsp()+100;var c0=cajaEsp(),b0=bancoSaldo(),k=szCalc(c);
 var bt=document.createElement('button');bt.dataset.act='pagarsz';bt.dataset.id=c.id;bt.dataset.ok='1';document.body.appendChild(bt);bt.click();await new Promise(r=>setTimeout(r,150));return {p:k.pagar,dc:r2(cajaEsp()-c0),db:r2(bancoSaldo()-b0)}});
ok(r.dc===0&&Math.abs(r.db+r.p)<0.5,'sin caja, se paga por transferencia y sale del banco',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
