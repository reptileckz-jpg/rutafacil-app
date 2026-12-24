/* 80 · "Hoy no vino" con clientes por visitar: pregunta quién los visita y lleva a Rutas */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(async()=>{S.role='admin';S.pinOk[pinKey()]=true;var c=S.choferes.filter(z=>z.puesto==='chofer')[0];var n=lista81(c.id,hoy81()).L.filter(x=>!x.done).length;var t=document.createElement('button');t.dataset.act='asis118';t.dataset.id=c.id;t.dataset.v='falta';document.body.appendChild(t);t.click();t.remove();await new Promise(r=>setTimeout(r,200));return {n,txt:document.body.innerText.match(/tenía \d+ clientes? hoy/)?.[0]||'',hay:!!document.querySelector('[data-act="nav80"]')}});
ok(r.n>0&&/tenía \d+ clientes? hoy/.test(r.txt)&&r.hay,'marca que no vino: pregunta quién visita a sus clientes',r);
r=await p.evaluate(()=>{document.querySelector('[data-act="nav80"]').click();return {tab:S.tab.admin,m:S.modal}});
ok(r.tab==='rutas'&&!r.m,'"Ir a Rutas" lleva a Rutas',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
