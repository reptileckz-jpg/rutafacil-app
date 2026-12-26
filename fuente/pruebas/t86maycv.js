/* 86 · 169 · guardar el costo del viaje no deja un mayoreo más barato que el costo */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const r=await p.evaluate(()=>{S.role='admin';var c=S.cargas.filter(x=>x.cajas)[0];var k=cvCalc(c).k;var l=lpSt(c);var mp0=JSON.stringify(S.mayP);
 l.mR=String(Math.floor(k.costoCaja-10));var bt=document.createElement('button');bt.dataset.act='cvconfirm2';bt.dataset.id=c.id;document.body.appendChild(bt);bt.click();var a=JSON.stringify(S.mayP)===mp0,t=S.toast;
 l.mR=String(Math.ceil(k.costoCaja+30));l.mM=String(Math.ceil(num(k.costoKgM||0)+3));bt.click();var b2=num((S.mayP||{}).R)===num(l.mR);return {a,t,b2,cc:k.costoCaja}});
ok(r.a&&/No se guardó/.test(r.t||''),'con el mayoreo abajo del costo no se guarda',r);
ok(r.b2,'con un mayoreo arriba del costo sí',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
