/* 86 · la caja ya no sube sola: un cierre atrasado ya resumido no se repone y el repetido se quita */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';S.atr93=null;var d=addD121(iso(TODAY),-70);S.cierresPrev=S.cierresPrev||[];S.cierresPrev.push({id:'arr122c_'+d,arr122:1,rec:350,ch:0,fa:d});
 var k='k86';S.atras93=S.atras93||{};S.atras93[k]={id:1,f:d,hecho:1,rec:{f:d}};REC54.m=null;localStorage.setItem('rec54',JSON.stringify({k86:{rec:{f:d},cp:{n:9,rec:350,ch:1,f:d,atras94:1}}}));
 var c0=cajaEsp();render();var c1=cajaEsp();
 /* ya repuesto antes de esta versión */
 S.cierresPrev.push({n:10,rec:350,ch:1,f:d,atras94:1,rest54:1});var c2=cajaEsp();render();var c3=cajaEsp();
 return {c0,c1,c2,c3,dup:(S.dup86||[]).length,rest:S.cierresPrev.filter(c=>c.rest54).length}});
ok(r.c1===r.c0,'no se repone el cierre de un día ya resumido',r);ok(r.c3===r.c0&&r.dup===1&&r.rest===0,'el repuesto de más se quita y queda guardado aparte',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
