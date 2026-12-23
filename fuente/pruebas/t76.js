/* 76 · tanque: la salida propone con el que cerró ayer; si sale con más sin registrar gasolina, URGENTE al dueño */
const {chromium}=require('playwright');let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
(async()=>{const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:412,height:900}})).newPage();p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
await p.addInitScript(()=>{window.__pnTest=1;window.__hora93=9});await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(800);
let r=await p.evaluate(()=>{S.role='rep';S.chofHoy=S.choferes.filter(c=>c.puesto==='chofer')[0].id;S.pinOk[pinKey()]=true;var vid=String(vehHoy().id);S.tank76={};S.tank76[vid]={t:'3/8',f:iso(new Date(TODAY.getTime()-864e5)),ch:S.chofHoy};
 S.salida={ok:false};S.cierre.tankIni='Lleno';S.cierre.t76=0;S.recs=[];render();return S.cierre.tankIni});
ok(r==='3/8','la salida propone el tanque con el que regresó ayer (3/8), no "Lleno"',r);
r=await p.evaluate(()=>{S.cierre.tankIni='Lleno';var n0=S.avPrecio.length;var b=document.createElement('button');b.dataset.act='saltankok';document.body.appendChild(b);b.click();b.remove();return S.avPrecio.slice(n0).join('|')});
ok(/URGENTE: .*salió con el tanque en Lleno .*regresó en 3\/8, sin registrar gasolina/.test(r),'si sale en "Lleno" sin registrar gasolina: URGENTE al dueño',r);
r=await p.evaluate(()=>{S.salida={ok:false};S.cierre.tankIni='Lleno';S.recs=[{tipo:'Gasolina',precio:24,litros:30,total:720}];var n0=S.avPrecio.length;var b=document.createElement('button');b.dataset.act='saltankok';document.body.appendChild(b);b.click();b.remove();S.recs=[];return S.avPrecio.length-n0});
ok(r===0,'si registró gasolina, no avisa',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
