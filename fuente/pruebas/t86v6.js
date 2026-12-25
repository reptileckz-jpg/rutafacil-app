/* 86 · la segunda vuelta también avisa si sale a perder */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));let dlg=[];p.on('dialog',d=>{dlg.push(d.message());d.accept()});await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='rep';var ch=S.choferes.filter(c=>c.puesto==='chofer')[0];S.chofHoy=ch.id;S.salida.ok=true;S.cierre.sent=false;S.vehHoy=S.veh[0].id;
 S.log=[{id:'a',c:S.cli[0].id,R:2,total:900,pago:900}];S.stops=[{c:S.cli[0].id,done:true}];S.sv=[S.cli[1].id,S.cli[2].id];S.inv.reparto=1;S.inv.repartoKg=0;
 var v=perdV2_86();S.inv.reparto=300;var v2=perdV2_86();S.inv.reparto=1;return {v:v&&{malo:v.malo,cajas:v.cajas},v2:v2&&v2.malo,log:S.log.length}});
ok(r.v&&r.v.malo&&r.v.cajas===1&&!r.v2&&r.log===1,'calcula la otra vuelta con lo que lleva y no toca sus ventas',r);
await p.evaluate(()=>{S.tab.rep='ruta';var d=document.createElement('button');d.dataset.act='sviniciar';document.body.appendChild(d);d.click()});await p.waitForTimeout(100);
r=await p.evaluate(()=>({av:S.avPrecio.some(a=>/otra vuelta/.test(a))}));
ok(dlg.some(m=>/otra vuelta/.test(m))&&r.av,'pregunta al chofer y le avisa al dueño',{dlg,r});
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
