/* 86 · 185 · mayoreo con permiso del dueño no cuenta para "mayoreo en revisión" */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const prueba=(con)=>p.evaluate(async(con)=>{S.role='rep';var c=S.cli.filter(z=>!z.mayoreo)[0];c.mayAM=[];window.curCli=()=>c;S.mayPide=con?[{c:c.id,ch:+S.chofHoy,f:iso(TODAY),est:'ok'}]:[];
 var bt=document.createElement('button');bt.dataset.act='guardar';document.body.appendChild(bt);
 bt.addEventListener('click',()=>S.log.push({c:c.id,mayT:'chofer'}));bt.click();bt.remove();await new Promise(r=>setTimeout(r,120));return (c.mayAM||[]).length},con);
let r=await prueba(true);ok(r===0,'con permiso no se cuenta',r);
r=await prueba(false);ok(r===1,'sin permiso sí se cuenta',r);
r=await p.evaluate(async()=>{S.role='admin';S.tab.admin='inicio';var c=S.cli.filter(z=>!z.mayoreo)[0];c.mayRev=true;c.mayNo=true;S.avPrecio=['URGENTE: a '+c.n+' se le dio mayoreo 2 veces en 10 días. Se bloqueó hasta que lo revises'];render();
 var vis=!!document.querySelector('[data-key="mayrev"]');var bt=document.createElement('button');bt.dataset.act='mayrevdes';bt.dataset.id=c.id;document.body.appendChild(bt);bt.click();bt.remove();
 return {vis,av:S.avPrecio.length,rev:c.mayRev}});
ok(r.vis,'"Mayoreo en revisión" ya se ve en Inicio',r);
ok(r.av===0&&r.rev===false,'al desbloquear se quita su aviso URGENTE',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
