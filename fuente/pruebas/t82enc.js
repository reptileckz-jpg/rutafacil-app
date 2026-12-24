/* 82 · un chofer encargado entra como encargado aunque su cuenta de la nube sea de chofer */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage({viewport:{width:412,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{var id=S.choferes.filter(c=>c.puesto==='chofer')[0].id;S.role='rep';S.chofHoy=id;S.pinOk[pinKey()]=true;S.popVisto={admin:iso(TODAY),cont:iso(TODAY)};S.precio.conf=iso(TODAY);
 NB.perfil={rol:'chofer',chId:id};NB.listo=true;S.enc={ch:+id,desde:iso(TODAY),hasta:iso(TODAY)};S.menu=true;render();var bt=document.querySelector('[data-act="encentrar"]');if(bt)bt.click();nbForzarRol();render();return {role:S.role,enc:S.encOn}});
ok(r.role==='admin'&&r.enc,'sigue como encargado después de dibujar',r);
r=await p.evaluate(()=>{S.encOn=false;nbForzarRol();return S.role});ok(r==='rep','sin entrar como encargado, la cuenta de chofer sigue siendo chofer',r);
r=await p.evaluate(()=>{S.encOn=true;S.role='admin';S.enc.hasta='2000-01-01';nbForzarRol();return S.role});ok(r==='rep','si ya venció el encargo, regresa a chofer',r);
await p.evaluate(()=>{NB.perfil=null;NB.listo=false});ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
