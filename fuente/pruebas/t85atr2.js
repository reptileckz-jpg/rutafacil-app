/* 85 · el cierre enviado y no recibido del dueño queda como "Cierre atrasado" */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';S.encOn=false;var ay=iso(new Date(TODAY.getTime()-864e5));S.rutasHist=S.rutasHist||[];S.rutasHist.push({f:ay,ch:ADM85,log:[{c:S.cli[0].id,R:1,M:0,V:0,total:280,pago:280,abono:70}],res:{efectivo:350,total:350},enviado:true,cierreReg82:null,recep82:null});
 S.atrC85=null;S.tab.admin='inicio';render();var L=atrasLista93().filter(x=>+x.id===+ADM85&&x.f===ay);S.atrC85=null;render();var L2=atrasLista93().filter(x=>+x.id===+ADM85&&x.f===ay);
 return {n:L.length,ef:L[0]&&L[0].ef,n2:L2.length,txt:/data-act="atr93"/.test(rutas92())}});
ok(r.n===1&&r.ef===350,'queda el cierre atrasado del dueño con su efectivo',r);ok(r.n2===1,'no se duplica',r);ok(r.txt,'sale en Rutas con Recibir',r);
r=await p.evaluate(async()=>{var x=atrasLista93().filter(x=>+x.id===+ADM85)[0];atrasAbre93(x.k);await new Promise(r=>setTimeout(r,200));var ab=!!S.atr93,tab=S.tab.admin;var c0=cajaEsp();return {ab,tab,ef:S.cierre&&S.cierre.res&&S.cierre.res.efectivo}});
ok(r.ab,'se abre para recibirlo',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
