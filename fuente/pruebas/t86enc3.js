/* 86 · 211/212 · encargado: no cobra deudas ni quita bloqueos sin permiso; el límite no se baja al guardar */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const clk=(act,ds)=>p.evaluate(([a,d])=>{var bt=document.createElement('button');bt.dataset.act=a;Object.assign(bt.dataset,d||{});document.body.appendChild(bt);bt.click();bt.remove()},[act,ds]);
let r=await p.evaluate(()=>{S.role='admin';S.enc={ch:S.choferes[1].id,desde:iso(TODAY),hasta:iso(TODAY),p:{cierres:true}};S.encOn=true;var c=S.cli[0];c.cred=450;window._c=c.id;return {vig:enc83(),c0:cajaEsp()}});
await clk('cobrartodo',{id:String(r.c0!=null?await p.evaluate(()=>window._c):0)});await p.waitForTimeout(100);
let r2=await p.evaluate(()=>({cred:cl(window._c).cred,c:cajaEsp()}));
ok(r.vig&&r2.cred===450&&Math.abs(r2.c-r.c0)<0.01,'sin permiso no borra la deuda ni sube la caja',[r,r2]);
r=await p.evaluate(()=>{var c=cl(window._c);c.limMan=600;S.cliEdit=c.id;S.ce={lim:'5000'};return 1});
await clk('cesave');await p.waitForTimeout(50);
r2=await p.evaluate(()=>{var c=cl(window._c);return {ce:S.ce&&S.ce.lim,man:c.limMan}});
ok(String(r2.ce)==='600'&&r2.man===600,'al rechazar el cambio de límite se queda la excepción del dueño (600)',r2);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
