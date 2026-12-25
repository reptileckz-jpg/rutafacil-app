/* 86 · corrección que sube arriba del permiso de mayoreo: la tarjeta lo dice y lo de más se le anota al chofer */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';var ch=S.choferes.filter(x=>x.puesto==='chofer')[0],c=S.cli[0];S.precio.R=450;
 S.mayPide=(S.mayPide||[]).concat([{c:c.id,ch:ch.id,f:iso(TODAY),t:Date.now(),est:'ok',R:1,M:0,pR:430,pM:0}]);
 S.corrs=[{c:c.id,logI:0,ch:ch.n,old:{R:1,M:0,pago:430},nw:{R:2,M:0,pago:860},mot:'',est:'pend'}];var h=corrAdmCard();return {h:/solo para 1 caja/.test(h)&&/\$20 más/.test(h)}});
ok(r.h,'la tarjeta dice el límite del permiso',r);
r=await p.evaluate(()=>{S.role='rep';var ch=S.choferes.filter(x=>x.puesto==='chofer')[0],c=S.cli[0];S.chofHoy=ch.id;c.mayNo=true;c.mayRev=true;var _c=curCli;curCli=function(){return c};S.d={R:1,M:0,may:true,pRm:430};
 var e1=entValida();S.d.R=3;var e2=entValida();curCli=_c;return {e1:e1&&e1[1],e2:e2&&e2[1],mn:c.mayNo}});
ok(!/revisión|no se le da mayoreo/.test(r.e1||'')&&r.mn===true,'con el permiso que cubre la venta sí deja guardar (y el bloqueo sigue)',r);
ok(/mayoreo/.test(r.e2||''),'con más cajas que el permiso no deja',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
