/* 85 · cerrar mes avisa pendientes; cierre atrasado en avisos; motivo de sobrante */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';S.encOn=false;var ch=S.choferes.filter(c=>c.puesto==='chofer')[0].id;S.atras93={};S.atras93[ch+'|2026-10-27']={id:ch,f:'2026-10-27',env:true,why:'cierre',ef:520,cj:0,pack:{}};
 var h=WZ.mes.pasos[0].html({m:'2026-10',nom:'octubre'});var av=avisos().filter(a=>/falta recibir el cierre/.test(a));return {L:av,h:/sin recibir/.test(h),av:av.length,mot:MOT82.indexOf('Regresó de una ruta y no se anotó')>=0}});
ok(r.h,'cerrar el mes avisa del cierre sin recibir',r);ok(r.av===1,'el cierre atrasado sale en los avisos',r);ok(r.mot,'motivo para cuando sobra',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
