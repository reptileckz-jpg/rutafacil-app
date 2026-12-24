/* 82 · más de 4 avisos urgentes al abrir: primero una sola lista; los repetidos salen una vez */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage({viewport:{width:412,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';S.popVisto={};S.popI=0;S.pop82=null;var ch=S.choferes[0].id;S.faltantes=[];for(var i=0;i<6;i++)S.faltantes.push({ch:ch,m:100+i,fecha:iso(TODAY),pend:true,desc:true});S.faltantes.push({ch:ch,m:100,fecha:iso(TODAY),pend:true,desc:true});
 var n=popItems().length;var d=document.createElement('div');d.innerHTML=popHTML();return {n,t:d.innerText.replace(/\s+/g,' ')}});
ok(r.n>=6,'hay muchos avisos (los repetidos una vez)',r.n);
ok(/Tienes \d+ avisos urgentes/.test(r.t)&&/uno por uno/.test(r.t)&&/Pendientes/.test(r.t),'primero sale una sola ventana con la lista',r);
r=await p.evaluate(()=>{S.pop82=iso(TODAY);var d=document.createElement('div');d.innerHTML=popHTML();return d.innerText.replace(/\s+/g,' ')});
ok(/1 de \d+/.test(r),'"Verlos uno por uno" sigue con las ventanas de antes',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
