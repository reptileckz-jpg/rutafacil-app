/* 82 · la venta con tarjeta queda por confirmar como la transferencia; "No llegó" anota el faltante */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage({viewport:{width:412,height:900}});const errs=[];p.on('dialog',d=>d.accept());p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';S.pinOk[pinKey()]=true;S.popVisto={admin:iso(TODAY),cont:iso(TODAY)};S.precio.conf=iso(TODAY);S.avPrecio=[];S.modal=null;S.tab.admin='inicio';
 var b0=bancoSaldo(),ch=S.choferes.filter(c=>c.puesto==='chofer')[0];S.bancoMov=S.bancoMov||[];S.bancoMov.push({f:iso(TODAY),h:'10:00',m:498.89,t:'Venta con tarjeta',n:'La Tía Meche · '+ch.n});render();
 var e=document.querySelector('main [data-x="tr79"]');return {b0,b1:bancoSaldo(),t:e?e.innerText.replace(/\s+/g,' '):'',ch:ch.n}});
ok(Math.abs(r.b1-r.b0)<0.01,'la venta con tarjeta no sube el banco hasta confirmarla',r);
ok(/tarjeta/.test(r.t)&&/498\.89/.test(r.t),'en Inicio pregunta si llegó',r);
r=await p.evaluate(()=>{var n0=S.faltantes.length;var b=document.querySelector('main [data-x="tr79"] [data-act="tr79no"]');b.click();return new Promise(res=>setTimeout(()=>res({f:S.faltantes.slice(n0).map(x=>x.m)}),120))});
ok(r.f.length===1&&Math.abs(r.f[0]-498.89)<1,'"No llegó" le anota el faltante al chofer',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
