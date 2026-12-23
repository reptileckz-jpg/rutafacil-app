/* 52b · gasolina: no se aceptan más litros de los que caben en el tanque; si es más de lo que le faltaba según la aguja, aviso al dueño */
const {chromium}=require('playwright');let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));await p.addInitScript(()=>{window.__pnTest=1});await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(900);
const r=await p.evaluate(()=>{S.role='rep';var v=vehHoy();v.capL=80;S.cierre.tankIni='1/2';var bt;var R={},T=[],_t=toast;toast=function(x){T.push(x);return _t.apply(this,arguments)};
 ['300','70','30'].forEach(function(x){S.rc={tipo:v.comb,precio:'24',litros:x,total:'',manual:false,foto:'data:image/jpeg;base64,AA'};T.length=0;bt=document.createElement('button');bt.dataset.act='recargar';document.getElementById('root').appendChild(bt);bt.click();var av=S.avPrecio.filter(function(z){return z.indexOf('anotó '+x+' litros')>-1}).join('|');R[x]={rec:T.some(function(z){return /Recarga registrada/.test(z)})?1:0,av:av,t:T.join('|')}});return R});
ok(r['300'].rec===0&&/No caben 300 litros/.test(r['300'].t),'300 litros en un tanque de 80: no se acepta',r['300']);
ok(r['70'].rec===1&&/solo le cabían unos 40/.test(r['70'].av),'70 litros con el tanque a la mitad: se registra y le llega aviso al dueño',r['70']);
ok(r['30'].rec===1&&!r['30'].av,'30 litros con el tanque a la mitad: normal, sin aviso',r['30']);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
