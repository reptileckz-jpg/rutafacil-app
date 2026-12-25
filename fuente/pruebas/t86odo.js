/* 86 · el odómetro real menor que el de la app se puede confirmar */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{var v=S.veh[0];v.odo=100056;S.vehHoy=v.id;S.cierre=S.cierre||{};var i=document.createElement('input');i.dataset.bind='cierre.odoIni';i.value='90790';document.body.appendChild(i);i.dispatchEvent(new Event('change',{bubbles:true}));i.remove();return v.id});
await p.waitForTimeout(150);
r=await p.evaluate(id=>({u:ultOdo89(id),o:num(S.cierre.odoIni),a:S.avPrecio.filter(x=>/corrigió el odómetro/.test(x)).length}),r);
ok(r.u===90790&&r.o===90790,'se queda el odómetro real y la app ya no lo regresa',r);ok(r.a===1,'aviso URGENTE al dueño',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
