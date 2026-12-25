/* 86 · salir a perder: se calcula antes de iniciar y le llega URGENTE al dueño */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='rep';var ch=S.choferes.filter(c=>c.puesto==='chofer')[0];S.chofHoy=ch.id;S.salida.ok=false;S.salida.R=1;S.salida.M=0;S.inv.reparto=0;S.inv.repartoKg=0;S.vehHoy=S.veh[0].id;S.stops=S.cli.slice(0,3).map(c=>({c:c.id,done:false}));S.log=[];var v=perd86();var cc=costoCajaAct();S.precio.R=Math.round(cc+60);var v2=perd86();S.salida.R=200;var v3=perd86();return {v:!!v,v2:v2&&{cajas:v2.cajas,min:v2.min},v3:!!v3,ok:S.salida.ok,inv:S.inv.reparto}});
ok(r.v2&&r.v2.cajas===1,'con 1 caja la vuelta sale con pérdida, antes de iniciar',r);ok(!r.v3,'con muchas cajas no',r);ok(r.ok===false&&r.inv===0,'el cálculo no cambia la salida ni el camión',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
