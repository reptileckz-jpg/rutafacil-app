/* 86 · día de pago en $0: el dueño ve que no sale dinero; el chofer ve cuánto ganó y cuánto queda debiendo */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,400):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';var c=S.choferes.filter(x=>x.puesto==='chofer')[0];c.sz={tipo:'semana',monto:1200,dias:5,cv:0,kv:0};S.faltantes=(S.faltantes||[]).filter(x=>x.ch!==c.id);S.faltantes.push({ch:c.id,m:2000,fecha:iso(TODAY),desc:true,pend:true,txt:'Faltó dinero'});
 var m=confMsg({act:'pagarsz',id:String(c.id)});return {id:c.id,m:m&&m.m}});
const ID=r.id;ok(/no recibe dinero/.test(r.m)&&/Quedan \$1,400/.test(r.m),'el dueño ve que no sale dinero y lo que queda',r);
r=await p.evaluate(async(id)=>{S.confirm={t:'x',m:'x',ds:{act:'pagarsz',id:String(id)},vals:{}};render();document.querySelector('[data-act="confok"]').click();return 1},ID);
await p.waitForTimeout(300);
r=await p.evaluate((id)=>{var P=S.pagosSueldo.filter(x=>x.ch===id),x=P[P.length-1],F=S.faltantes.filter(f=>f.ch===id&&f.arrastre&&f.pend);S.role='rep';S.chofHoy=id;S.pagoVisto86=null;var h=pagoCard86();return {n:P.length,x:x,det:x&&x.det86,txt:F.length&&F[F.length-1].txt,h:h.replace(/<[^>]+>/g,' ').slice(0,300)}},ID);
ok(r.det&&r.det.queda===1400,"el pago guarda su cuenta",r);
ok(/semana al/.test(r.txt||''),'lo que queda debiendo dice de qué semana es',r.txt);
ok(/no recibiste dinero/.test(r.h)&&/Ganaste/.test(r.h)&&/Quedas debiendo/.test(r.h),'la tarjeta del chofer explica',r.h);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
