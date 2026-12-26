/* 86 · 164 · mayoreo autorizado por el dueño ya no manda el URGENTE de "mayoreo a mano"; sin permiso sí */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const r=await p.evaluate(()=>{S.role='rep';var c=S.cli[0];var mk=id=>({id:id,c:c.id,R:2,M:0,total:440,pago:440,may:true,tR:{t:'mayChofer',pr:220,n:260}});
 var cnt=()=>(S.avPrecio||[]).filter(a=>/mayoreo a mano/.test(a)).length;
 S.avPrecio=[];S.u79=null;S.mayPide=[];S.log=[mk('x1')];u79Revisa();var a=cnt();
 S.avPrecio=[];S.u79=null;S.mayPide=[{c:c.id,ch:+S.chofHoy,f:iso(TODAY),est:'ok',pR:220,pM:0}];S.log=[mk('x2')];u79Revisa();var b=cnt();S.mayPide=[];S.log=[];return {a,b}});
ok(r.a===1,'sin permiso: URGENTE de mayoreo a mano',r);
ok(r.b===0,'con el permiso del dueño a ese precio: sin URGENTE',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
