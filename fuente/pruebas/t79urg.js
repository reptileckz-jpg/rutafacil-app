/* 79 · huecos del chofer: al dueño le llega URGENTE (mayoreo a mano, gasto sospechoso, gasolina que no cabe, odómetro con salto, más gastos que cobros) */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const p=await b.newPage({viewport:{width:390,height:844}});await p.addInitScript(()=>{window.__pnTest=1;window.open=function(){return null}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);const ev=(f,a)=>p.evaluate(f,a);
await ev(()=>{S.popVisto={admin:iso(TODAY),cont:iso(TODAY)};S.precio.conf=iso(TODAY);S.role='rep';S.chofHoy=1;S.pinOk[pinKey()]=true;S.tutVisto={rep:true,admin:true};S.salida.ok=true;S.avPrecio=[];S.log=[];S.gch=[];render()});
const U=()=>ev(()=>S.avPrecio.filter(x=>/^URGENTE/.test(x)));
/* mayoreo a mano */
await ev(()=>{var c=S.cli[0];S.log.push({c:c.id,R:2,M:10,V:0,total:630,pago:630,abono:0,pr:240,pm:15,may:true,tR:{t:'mayChofer',pr:240,n:260},tM:{t:'mayChofer',pr:15,n:18},h:'10:00'});render()});
let u=await U();ok(u.length===1&&/mayoreo a mano/.test(u[0])&&/dejó de cobrar \$70/.test(u[0]),'mayoreo a mano: URGENTE con cuánto dejó de cobrar ($70)',u);
await ev(()=>render());u=await U();ok(u.length===1,'no se repite el aviso',u.length);
/* venta normal: nada */
await ev(()=>{var c=S.cli[1];S.log.push({c:c.id,R:1,M:0,V:0,total:260,pago:260,abono:0,pr:260,pm:18,tR:{t:'dia',pr:260,n:260},h:'10:30'});render()});u=await U();ok(u.length===1,'venta a precio del día: sin aviso urgente',u.length);
/* gasto sospechoso */
await ev(()=>{S.gch.push({tipo:'Otro',m:350,nota:'cosas',foto:'x',h:'11:00'});render()});u=await U();ok(u.length===2&&/Revisa el gasto/.test(u[1])&&/"Otro"/.test(u[1]),'gasto "Otro" con nota "cosas": URGENTE',u[1]);
await ev(()=>{S.gch.push({tipo:'Comida',m:90,nota:'comida en la fonda del mercado',foto:'x',h:'13:00'});render()});u=await U();ok(u.length===2||!/Comida \$90/.test(u[u.length-1]||'')||/pasan lo que cobró/.test(u[u.length-1]),'gasto normal con explicación: sin aviso por sí solo',u.slice(2));
/* gasolina que no cabe: el aviso ya existente sube a URGENTE */
await ev(()=>{S.avPrecio.push('Revisa la gasolina de Danu: anotó 40 litros, pero con el tanque en Lleno solo le cabían unos 0 (Nissan)');render()});u=await U();ok(/^URGENTE: Revisa la gasolina/.test(u[u.length-1]),'gasolina que no cabe: ahora es URGENTE',u[u.length-1]);
/* odómetro con salto */
await ev(()=>{var v=vehHoy();v.odo=89110;S.cierre.odoIni=89300;render()});u=await U();ok(/190 km que nadie anotó/.test(u[u.length-1]||''),'odómetro 190 km arriba del último: URGENTE',u[u.length-1]);
/* más gastos que cobros al enviar el cierre */
const n0=(await U()).length;
await ev(()=>{S.gch.push({tipo:'Llanta',m:1000,nota:'ponchadura en la carretera',foto:'x',h:'14:00',u79:1});S.cierre.sent=true;render()});
u=await U();ok(u.length>n0&&/cierra con más gastos/.test(u[u.length-1]),'cierre con más gastos que cobros: URGENTE',u[u.length-1]);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
