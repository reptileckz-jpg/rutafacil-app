/* 82 · la última pregunta del cierre dice lo declarado en este cierre */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='rep';S.chofHoy=S.choferes.filter(c=>!esAdm(c))[0].id;S.cierre.sent=false;S.cierre.gxConf=true;var deb=num(cierreRes().efectivo);
 S.cierre.corte={ent:840};S.cierre.entrega=String(Math.max(0,deb)+280);var a=confMsg({act:'enviar'}).m;
 var o=cierreRes;cierreRes=function(){var x=o.apply(this,arguments);x=Object.assign({},x,{efectivo:-360});return x};S.cierre.entrega='';var c=confMsg({act:'enviar'}).m;cierreRes=o;return {deb:deb,a:a,c:c}});
ok(r.a.indexOf('$'+(Math.max(0,r.deb)+280).toLocaleString('en-US'))>=0&&r.a.indexOf('840')<0,'dice lo declarado, no el corte viejo',r);
ok(/no entregas dinero/i.test(r.c)&&/360/.test(r.c)&&!/−|-\$/.test(r.c),'cierre negativo: "Hoy no entregas dinero… te regresa $360"',r.c);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
