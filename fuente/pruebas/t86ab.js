/* 86 · 202 · abono menor sin ticket: en Inicio se confirma o se le cobra al chofer */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';S.tab.admin='inicio';var c=S.cli[0],ch=S.choferes.filter(z=>z.puesto==='chofer')[0];c.cred=250;
 S.avPrecio=['URGENTE: '+c.n+' quedó con deuda de $250 (abonó $200, antes debía $450) y se fue SIN ticket (no tiene WhatsApp): confírmalo con el cliente · entregó '+ch.n];render();
 return {card:!!document.querySelector('[data-x="ab86"] [data-act="ab86mas"]')}});
ok(r.card,'sale arriba en Inicio con "Pagó más"',r);
r=await p.evaluate(async()=>{var c=S.cli[0],ch=S.choferes.filter(z=>z.puesto==='chofer')[0],f0=S.faltantes.length;window.__ab86='450';document.querySelector('[data-act="ab86mas"]').click();await new Promise(r=>setTimeout(r,50));
 return {cred:c.cred,F:S.faltantes.slice(f0).map(f=>[f.ch===ch.id,f.m]),av:S.avPrecio.length}});
ok(r.cred===0&&r.F.length===1&&r.F[0][0]&&r.F[0][1]===250&&r.av===0,'la deuda baja $250 y al chofer se le anota un faltante de $250',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
