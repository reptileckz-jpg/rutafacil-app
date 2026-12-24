/* 79 · transferencias del chofer "por confirmar", pista del PIN sin números, km por litro imposibles */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const p=await b.newPage({viewport:{width:390,height:844}});await p.addInitScript(()=>{window.__pnTest=1;window.open=function(){return null}});const errs=[];p.on('dialog',d=>d.accept());p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);const ev=(f,a)=>p.evaluate(f,a);
let r=await ev(()=>{S.popVisto={admin:iso(TODAY),cont:iso(TODAY)};S.precio.conf=iso(TODAY);var b0=bancoSaldo();S.bancoMov=S.bancoMov||[];S.bancoMov.push({f:iso(TODAY),h:'10:00',m:520,t:'Transferencia',n:'Doña Chela · Danu'});render();return {b0,b1:bancoSaldo(),pend:S.bancoMov.slice(-1)[0].pend79}});
ok(r.pend===1&&Math.abs(r.b1-r.b0)<0.01,'la transferencia que anota el chofer no sube el banco hasta confirmarla',r);
r=await ev(()=>{S.role='admin';S.pinOk[pinKey()]=true;S.tab.admin='inicio';S.modal=null;render();var c=document.querySelector('[data-x="tr79"]');return {hay:!!c,t:c&&c.innerText}});
ok(r.hay&&/Te llegaron estas transferencias/.test(r.t)&&/\$520/.test(r.t),'en Inicio el dueño ve "¿Te llegaron estas transferencias?"',r);
r=await ev(()=>{var b0=bancoSaldo();document.querySelector('[data-act="tr79si"]').click();return {b0,b1:bancoSaldo(),card:!!document.querySelector('[data-x="tr79"]'),h:S.hist.slice(-1)[0].x}});
ok(Math.abs(r.b1-r.b0-520)<0.01&&!r.card&&/Confirmó que llegó/.test(r.h),'"Sí llegó": el banco sube $520 y queda en el historial',r);
r=await ev(()=>{S.bancoMov.push({f:iso(TODAY),h:'11:00',m:300,t:'Transferencia',n:'El Jarocho · Danu'});render();var b0=bancoSaldo();document.querySelector('[data-act="tr79no"]').click();var c=S.choferes.filter(z=>z.n==='Danu')[0];return {b0,b1:bancoSaldo(),h:S.hist.slice(-1)[0].x,av:c&&(S.rutaAv[c.id]||[]).slice(-1)[0]}});
ok(Math.abs(r.b1-r.b0)<0.01&&/NO llegó/.test(r.h)&&/NO le llegó la transferencia de \$300/.test(r.av||''),'"No llegó": el banco no sube, URGENTE en el historial y aviso al chofer',r);
/* pista del PIN */
r=await ev(()=>{S.px={t:'pista',k:'c:1',p:'es el 4 8 2 7'};render();document.querySelector('[data-act="pistasave"]').click();return {err:S.px&&S.px.err,g:(S.pinPista||{})['c:1']}});
ok(/4 números seguidos/.test(r.err||'')&&!r.g,'pista con el PIN (aunque tenga espacios): no se guarda',r);
r=await ev(()=>{S.hist.push({t:'x',q:'Danu',x:'Pista: es el 4827'});S.pinPista=S.pinPista||{};S.pinPista['c:9']='1234';render();return {h:S.hist.slice(-1)[0].x,g:S.pinPista['c:9']}});
ok(r.h==='Pista: es el ####'&&!r.g,'pistas viejas con números: se tapan en el historial y se borran',r);
/* km por litro imposibles */
r=await ev(()=>{S.px=null;S.role='rep';S.chofHoy=1;S.pinOk[pinKey()]=true;S.salida.ok=true;S.recs=[{tipo:'Gasolina',litros:40,total:940}];S.cierre.odoIni=89110;S.cierre.odo=89122;S.cierre.sent=true;S.cierre.g79=0;S.avPrecio=[];render();return S.avPrecio.filter(x=>/km por litro/.test(x))});
ok(r.length===1&&/^URGENTE/.test(r[0])&&/0.3 km por litro/.test(r[0]),'40 litros para 12 km: URGENTE al dueño',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
