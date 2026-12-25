/* 86 · anular un gasto del chofer con el cierre enviado le anota el faltante */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';var ch=S.choferes.filter(x=>x.puesto==='chofer')[0];S.chofHoy=ch.id;S.cierre=S.cierre||{};S.cierre.sent=true;S.gch.push({tipo:'Gasolina',m:1057.5,nota:'',foto:null,h:'17:00'});var n=S.faltantes.length;
 S.anF={tipo:'ch',i:S.gch.length-1,mot:'No se hizo'};anularHaz();return {F:S.faltantes.slice(n).map(x=>x.m)}});
ok(r.F.length===1&&r.F[0]===1057.5,'se le anota el faltante',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
