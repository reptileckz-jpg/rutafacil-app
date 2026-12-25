/* 86 · transferencia del chofer: pide folio y dice la forma de pago */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='rep';S.salida.ok=true;S.inv.reparto=30;S.cierre.salioR=30;var i=curStop();S.cur=i;var c=cl(S.stops[i].c);c.cred=0;resetDraft(c);S.d.R=1;S.d.M=0;S.d.V=0;S.d.forma='trans';S.tab.rep='entrega';render();
 var h=entResumen();window.__folio86='98765';S.bancoMov=S.bancoMov||[];var n=S.log.length,bm=S.bancoMov.length;var bt=document.createElement('button');bt.dataset.act='guardar';document.body.appendChild(bt);bt.click();
 return new Promise(res=>setTimeout(()=>{var l=S.log[S.log.length-1],t=S.bancoMov.slice(bm).filter(x=>x.t==='Transferencia')[0];res({fp:/Forma de pago/.test(h)&&/transferencia/i.test(h),nuevo:S.log.length>n,fol:l&&l.folio86,bn:t&&t.n})},200))});
ok(r.fp,'la ventana dice la forma de pago',r);ok(r.nuevo&&r.fol==='98765'&&/folio …98765/.test(r.bn||''),'queda el folio en la venta y en el banco',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
