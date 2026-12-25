/* 86 · vehículo sin papeles anotados ya no dice "Todo al día" */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{var v=vehAct()[0];v.segVence='';v.tcVence='';var h=fiVeh({t:'veh',id:v.id});var A=vehAvisos43(v);return {todo:/✓ Todo al día/.test(h),falta:/Falta anotar el seguro/.test(h),av:A.length}});
ok(!r.todo&&r.av>0,'avisa que faltan papeles',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
