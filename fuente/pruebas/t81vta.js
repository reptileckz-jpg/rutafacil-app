/* 81 · otra vuelta: lo que ya iba en el camión se suma a lo que carga al salir */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const setup=(insp)=>p.evaluate((insp)=>{S.role='rep';S.chofHoy=1;S.pinOk[pinKey()]=true;S.popVisto={admin:iso(TODAY),cont:iso(TODAY)};S.precio.conf=iso(TODAY);S.vws=[];var fo={gas:'data:x'};FOTOS.forEach(x=>fo[x[0]]='data:x');S.salida={ok:false,fotos:fo,R:0,M:5,err:'',odoOk:true,tankOk:true};S.cierre.odoIni=1000;S.inspR=insp?{ok:true,veh:String(S.vehHoy)}:null;S.inv.reparto=1;S.inv.repartoKg=10;S.inv.maduras=0;S.inv.kgMaduro=10;S.tab.rep='ruta';if(typeof salPon124==='function')salPon124(6);render();
 var t=document.querySelector('[data-act="iniciar"]');if(!t){t=document.createElement('button');t.dataset.act='iniciar';document.querySelector('main').appendChild(t)}t.click()},insp);
const est=()=>p.evaluate(()=>({eq:!!S.eqov,ok:S.salida.ok,rep:S.inv.reparto,kg:S.inv.repartoKg,mad:S.inv.maduras,kgMad:S.inv.kgMaduro,R:S.salida.R,M:S.salida.M,sR:S.cierre.salioR,sM:S.cierre.salioM}));
await setup(true);await p.waitForTimeout(120);/* la primera vez pregunta el equipo */
for(let i=0;i<2;i++){await p.evaluate(()=>{[].slice.call(document.querySelectorAll('#eqov [data-act="eqest"][data-v="bien"]')).forEach(x=>{if(x.getAttribute('aria-pressed')!=='true')x.click()})});await p.waitForTimeout(120)}
await p.evaluate(()=>{var o=document.querySelector('[data-act="eqok"]');if(o)o.click()});await p.waitForTimeout(300);
let r=await est();if(!r.ok){await setup(true);await p.waitForTimeout(120);r=await est()}
ok(r.ok&&r.rep===1&&r.kg===15,'sale con 1 caja y 15 kg (10 que ya traía + 5)',r);
ok(r.mad===0&&r.kgMad===5,'de la bodega solo salen los 5 kg nuevos',r);
ok(r.sR===1&&r.sM===15,'el cierre espera de regreso lo que salió',r);
await setup(false);await p.waitForTimeout(80);r=await est();
ok(!r.ok&&r.rep===1&&r.kg===10&&r.mad===0&&r.kgMad===10&&r.R===0&&r.M===5,'si no puede salir, todo queda como estaba',r);
r=await p.evaluate(()=>{S.inv.reparto=1;S.inv.repartoKg=10;S.salida.R=0;S.salida.M=0;return salFalta124(5)});
ok(r==='','con fruta en el camión no exige escribir otra carga',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
