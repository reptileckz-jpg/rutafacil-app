/* 86 · 206 · corregir una venta de la vuelta 1 no cambia la de otro cliente */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';var A=S.cli[0].id,B=S.cli[1].id;S.log=[{id:'vB',c:B,R:2,M:0,total:900,pago:900,pr:450,pm:0,abono:0,V:0}];
 S.corrs=[{c:A,logI:0,ch:'x',old:{R:2,M:0,pago:900},nw:{R:1,M:0,pago:430},mot:'',est:'pend'}];
 var bt=document.createElement('button');bt.dataset.act='corrok';bt.dataset.i='0';document.body.appendChild(bt);bt.click();return {R:S.log[0].R,t:S.log[0].total,est:S.corrs[0].est}});
ok(r.R===2&&r.t===900&&r.est==='no','no se aplica a la venta de otro cliente',r);
r=await p.evaluate(()=>{var B=S.cli[1].id;S.corrs=[{c:B,lid:'vB',logI:5,ch:'x',old:{R:2,M:0,pago:900},nw:{R:1,M:0,pago:450},mot:'',est:'pend'}];
 var bt=document.createElement('button');bt.dataset.act='corrok';bt.dataset.i='0';document.body.appendChild(bt);bt.click();return {R:S.log[0].R,est:S.corrs[0].est}});
ok(r.R===1&&r.est==='ok','con el número interno se aplica a la venta correcta',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
