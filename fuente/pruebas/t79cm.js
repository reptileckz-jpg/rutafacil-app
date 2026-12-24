/* 79 · Registrar carga nueva: avisa si no alcanza la caja; lo pagado por transferencia sale del banco y no de la caja */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:400,height:860}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{window.__pnTest=1;window.__hora93=12});await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(800);
const nueva=async(forma,q,pR)=>p.evaluate(([forma,q,pR])=>{S.role='admin';S.pinOk[pinKey()]=true;cmNuevo();var m=S.cm;m.R=true;m.quien='prov';m.provR=provNames()[0];m.kgR='800';m.cajas='40';m.pR=pR;var pg=cmPg(m.provR);pg.q=q;pg.c=forma;render();return m.provR},[forma,q,pR]);
const guarda=()=>p.evaluate(()=>{var n0=S.cargas.length;var t=document.createElement('button');t.dataset.act='cmguardar';document.body.appendChild(t);t.click();t.remove();render();return {n:S.cargas.length-n0,modal:S.modal&&(S.modal.t||S.modal.title||''),txt:document.body.innerText}});
/* transferencia de $1,000 con dinero en el banco */
await p.evaluate(()=>{S.bancoMov=S.bancoMov||[];S.bancoMov.push({f:iso(TODAY),m:5000,t:'Depósito desde la caja',n:'prueba'})});
let c0=await p.evaluate(()=>({c:cajaEsp(),b:bancoSaldo()}));
await nueva('trans','parte','100');await p.evaluate(()=>{cmPg(S.cm.provR).m='1000'});
let r=await guarda();
let c1=await p.evaluate(()=>({c:cajaEsp(),b:bancoSaldo()}));
ok(r.n===1,'se guarda la carga pagada por transferencia',r);
ok(Math.abs(c1.b-c0.b+1000)<0.5,'el banco baja $1,000',{c0,c1});
ok(Math.abs(c1.c-c0.c)<0.5,'la caja NO baja por la transferencia',{c0,c1});
/* efectivo de más: avisa antes */
const cj=await p.evaluate(()=>Math.round(cajaEsp()));
await nueva('','todo',String(Math.ceil((cj+3000)/40)));
r=await guarda();
ok(r.n===0&&/En la caja solo hay/.test(r.txt),'pagar en efectivo más de lo que hay en la caja: avisa antes de guardar',r);
r=await p.evaluate(()=>{var n0=S.cargas.length;var x=document.querySelector('[data-act="cm79si"]');if(x)x.click();render();return {n:S.cargas.length-n0,hay:!!x}});
ok(r.hay&&r.n===1,'"Sí, guardar así" la guarda',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
