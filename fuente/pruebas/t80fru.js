/* 80 · viaje asignado a un chofer que paga la fruta en efectivo: el efectivo que le das suma la fruta, avisa si no alcanza la caja */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const arma=(efe)=>p.evaluate((efe)=>{S.role='admin';S.pinOk[pinKey()]=true;vwNuevo();var v=S.vw;var ch=S.choferes.filter(z=>z.puesto==='chofer')[0];v.quien=ch.id;v.par=[vwPar('M')];v.par[0].prov=provNames()[0];v.par[0].plan='1000';v.par[0].pk='10';v.par[0].fpago='efe';v.efe=efe;v.k='listo';var T=[],_t=toast;toast=function(x){T.push(x);return _t.apply(this,arguments)};var c0=cajaEsp();vwAvanzar();toast=_t;return {T:T.join('|'),efe:v.efe,k:v.k,c0,c1:cajaEsp(),av:(S.rutaAv[ch.id]||[]).slice(-1)[0]}},efe);
await p.evaluate(()=>{S.aportes=(S.aportes||[]).concat([{f:iso(TODAY),m:50000,n:'prueba'}])});
let r=await arma('400');
ok(r.k==='seguir'&&r.efe==='10400','con caja suficiente: le das $10,400 ($10,000 de fruta + $400 de gastos)',r);
ok(Math.abs(r.c0-r.c1-10400)<0.5,'la caja baja $10,400',r);
ok(/\$10,000 para pagar la fruta y \$400 para gastos/.test(r.av||''),'al chofer le dice el desglose',r.av);
await p.evaluate(()=>{S.aportes=[]});
r=await arma('400');
ok(r.k==='listo'&&/en la caja hay/.test(r.T),'si no alcanza la caja: avisa y no asigna al primer toque',r);
r=await p.evaluate(()=>{vwAvanzar();return {k:S.vw.k,efe:S.vw.efe}});
ok(r.k==='seguir'&&r.efe==='10400','con el segundo toque sí lo asigna',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
