/* 81 · pagar un gasto fijo sin caja con "Dinero del dueño": una sola deuda y un solo gasto */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));S.role='admin';S.pinOk[pinKey()]=true;S.popVisto={admin:iso(TODAY),cont:iso(TODAY)};S.precio.conf=iso(TODAY);S.modal=null;
S.fijos=S.fijos||[];S.fijos.push({n:'Luz',m:850,cada:'mes',dia:1});var i=S.fijos.length-1;S.gastos.push({t:'Otro',m:cajaEsp()+5000,n:'para dejar la caja en negativo',f:iso(TODAY)});
var c0=cajaEsp(),a0=(S.aportes||[]).length,g0=S.gastos.length,pasos=[];
var bt=document.createElement('button');bt.dataset.act='fijopag';bt.dataset.i=String(i);document.querySelector('main').appendChild(bt);bt.click();
for(var k=0;k<6;k++){await W(60);var m=document.querySelector('[data-act="faltdueno"]');if(m){pasos.push('dueño');m.click();continue}
 var y=[...document.querySelectorAll('#modal [data-act], .modal [data-act], [role="dialog"] [data-act]')].filter(x=>/sí|si,|confirmar|pagar|continuar/i.test(x.innerText))[0];if(y){pasos.push(y.innerText.slice(0,20));y.click();continue}break}
await W(60);return {pasos,da:(S.aportes||[]).length-a0,dg:S.gastos.length-g0,dc:Math.round(cajaEsp()-c0),deuda:(S.aportes||[]).slice(a0).map(x=>x.m)}});
ok(r.da===1&&r.deuda[0]===850,'una sola deuda con el dueño de $850',r);
ok(r.dg===1,'un solo gasto de la luz',r);
ok(r.dc===0,'la caja queda igual (entra $850 del dueño y sale $850)',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
