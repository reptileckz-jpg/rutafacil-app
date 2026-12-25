/* 86 · "con cuánto te pagó" menor al efectivo: pregunta si queda fiado */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));let dl=[];p.on('dialog',d=>{dl.push(d.message());d.accept()});await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(async()=>{var k0=null;S.role='rep';var i=S.stops.findIndex(s=>!s.done&&cl(s.c)&&!credBloq(cl(s.c))&&!cl(s.c).rapida);if(i<0)return {no:1};S.cur=i;S.d={R:1,M:0,V:0,mode:'todo',pago:'',abono:'',con:'',may:false,vOk62:true,_tar72:'no'};S.screen='entrega';
 var bt=document.createElement('button');bt.dataset.act='entconf';document.body.appendChild(bt);var k=entregaCalc();S.d.con=String(k.efectivo-50);bt.click();await new Promise(r=>setTimeout(r,20));return {mode:S.d.mode,pago:S.d.pago,ef:k.efectivo}});
ok(dl.some(x=>/quedan fiados/.test(x))&&r.mode==='parte'&&+r.pago===r.ef-50,'pregunta y deja lo que falta fiado',{r,dl});
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
