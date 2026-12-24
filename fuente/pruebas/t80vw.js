/* 80 · la ventana del viaje (abierta / formulario del lado) es de cada celular: lo que llega de la nube no la abre */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const r=await p.evaluate(()=>{S.vws=[{t0:1,open:false,side:null,k:'x',quien:4}];var o=window._nbA80v;window._nbA80v=function(){S.vws[0].open=true;S.vws[0].side='gx';S.vws[0].k='y';S.vws.push({t0:2,open:true,side:'gx',quien:4});return true};var res=nbAplica([]);window._nbA80v=o;return {res,v:S.vws}});
ok(r.v[0].open===false&&r.v[0].side===null,'el viaje que estaba cerrado aquí sigue cerrado aunque el otro celular lo abrió',r.v[0]);
ok(r.v[0].k==='y','lo demás del viaje (el paso) sí se actualiza',r.v[0]);
ok(r.v[1].open===false&&r.v[1].side===null,'un viaje nuevo que llega de la nube no se abre solo',r.v[1]);
ok(r.res===true,'nbAplica sigue regresando lo mismo',r.res);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
