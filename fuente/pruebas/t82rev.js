/* 82 · venta abajo del costo avisa URGENTE; "No estaba" queda en Lo que pasó hoy */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage({viewport:{width:412,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='rep';S.avPrecio=[];S.actDia=[];var cc=costoCajaAct();var bt=document.createElement('button');bt.dataset.act='guardar';
 var h=function(){S.log.push({c:S.cli[0].id,R:1,M:0,pr:2,pm:0,total:2,pago:2,abono:0})};window.addEventListener('click',h,false);document.body.appendChild(bt);bt.click();bt.remove();window.removeEventListener('click',h,false);
 return new Promise(res=>setTimeout(()=>res({cc,av:S.avPrecio.filter(x=>/vendió 1 caja/.test(x)),act:S.actDia.map(a=>a.x)}),50))});
ok(r.cc>2&&r.av.length===1&&/URGENTE/.test(r.av[0]),'venta a $2 avisa URGENTE',r);
ok(r.act.some(x=>/debajo del costo/.test(x)),'y queda en Lo que pasó hoy',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
