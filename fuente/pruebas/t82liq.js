/* 82 · vender un vehículo que todavía se debe: avisa la deuda y pregunta si ya se liquidó */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('dialog',d=>d.type()==='prompt'?d.accept(d.defaultValue()):d.accept());p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';S.tab.admin='inicio';var v=S.veh[0];v.cred={con:'Banco X',tasa:14,mens:12160,pagados:2,fin:445000,primer:iso(new Date(TODAY.getTime()-70*864e5)),dia:5};
 S.ventasPend=[{vid:v.id,m:400000}];var m=confMsg({act:'ventaok',i:0}).m;S.modal=null;render();
 var bt=document.createElement('button');bt.dataset.act='ventaok';bt.dataset.i='0';document.body.appendChild(bt);_confOk=true;return {m:m,id:v.id}});
ok(/todavía debes \$4\d\d,/.test(r.m),'la confirmación dice cuánto se debe',r.m);
await p.evaluate(()=>{var vx2=S.ventasPend.splice(0,1)[0],vh2=vehById(vx2.vid);S.aportes.push({t:'Venta de vehículo',de:vh2.n,m:vx2.m,f:iso(TODAY)});vh2.baja=true;render()});
await p.waitForTimeout(200);
r=await p.evaluate(id=>{var v=vehById(id);return {liq:v.liq82,card:!!document.querySelector('[data-x="liq82"]')}},r.id);
ok(r.liq&&r.liq.saldo>400000&&r.card,'queda la tarjeta "¿Ya lo liquidaste?" en Inicio',r);
r=await p.evaluate(id=>{var g0=S.gastos.length;document.querySelector('[data-act="liq82"][data-v="caja"]').click();var v=vehById(id);return {g:S.gastos.slice(g0),saldo:credInfo(v.cred).saldo,card:!!document.querySelector('[data-x="liq82"]')}},r.liq?(await p.evaluate(()=>S.veh[0].id)):0);
ok(r.g.length===1&&r.g[0].t==='Abono a capital de vehículo'&&r.saldo<1&&!r.card,'"Sí, de la caja": sale de la caja y el crédito queda en 0',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
