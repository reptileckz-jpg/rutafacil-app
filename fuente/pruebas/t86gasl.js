/* 86 · 208 · llenar el tanque no da el aviso falso de "solo recorrió" */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const f=(ini,fin,lt)=>p.evaluate(([ini,fin,lt])=>{S.role='rep';var v=vehHoy();v.capL=80;S.recs=[{litros:lt,m:lt*24}];S.cierre=Object.assign(S.cierre||{},{sent:true,g79:0,odoIni:1000,odo:1010,tankIni:ini,tank:fin});var n0=S.avPrecio.length;u79Cierre();return S.avPrecio.slice(n0).filter(t=>/solo recorrió/.test(t)).length},[ini,fin,lt]);
ok(await f('1/4','Lleno',60)===0,'de 1/4 a lleno con 60 L: sin aviso');
ok(await f('1/4','1/4',60)===1,'60 L sin que suba el tanque: sí avisa');
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
