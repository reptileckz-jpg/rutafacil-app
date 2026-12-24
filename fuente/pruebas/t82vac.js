/* 82 · vacaciones que empiezan mañana no cambian el precio de hoy; el día que empiezan sí, y al regresar vuelve el de antes */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';S.precio.R=280;var ma=iso(new Date(TODAY.getTime()+864e5)),pa=iso(new Date(TODAY.getTime()+2*864e5)),ch=S.choferes.filter(c=>c.puesto==='chofer')[0].id;
 vacEmpieza({ch:ch,desde:ma,hasta:pa,pR:250,pM:0,efe:0,manda:'enc'});render();var b1=vacBanner();return {R:S.precio.R,vac:S.vac[S.adminYo],b1:b1}});
ok(+r.R===280&&!r.vac&&!r.b1,'empiezan mañana: el precio de hoy sigue en 280 y no dice "Estás de vacaciones"',r);

r=await p.evaluate(()=>{var t0=TODAY;TODAY=new Date(TODAY.getTime()+864e5);render();var o={R:S.precio.R,vac:S.vac[S.adminYo],b:vacBanner().replace(/<[^>]+>/g,' ')};TODAY=t0;return o});
ok(+r.R===250&&r.vac&&!/le llegan a \./.test(r.b),'el día que empiezan sí se pone 250 y el aviso no sale sin nombre',r);
r=await p.evaluate(()=>{vacTermina(true);return S.precio.R});ok(+r===280,'al regresar vuelve el precio de antes',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
