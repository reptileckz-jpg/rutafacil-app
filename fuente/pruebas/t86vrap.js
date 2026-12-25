/* 86 · venta rápida sin regresar la vacía: queda anotada y le llega aviso al dueño */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(async()=>{S.role='rep';var c={id:99086,n:'Venta rápida',rapida:true,oculto:true,cred:0,vac:0};S.cli.push(c);
 var _e=entregaCalc;entregaCalc=function(){return {c:c,vacias:0,total:450,pago:450}};S.d={R:1,M:0};var a0=(S.avPrecio||[]).length;
 var bt=document.createElement('button');bt.dataset.act='guardar';bt.addEventListener('click',function(){S.log.push({id:'vr86',c:c.id,R:1,total:450,pago:450})});document.body.appendChild(bt);bt.click();
 await new Promise(r=>setTimeout(r,50));entregaCalc=_e;return {lg:S.log.slice(-1)[0],conf:!!CONF.entconf,v:(S.vacRap86||[]).length,av:(S.avPrecio||[]).slice(a0)}});
ok(r.v===1&&/sin regresar 1 vacía/.test(r.av.join(' ')),'queda anotada y aviso al dueño',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
