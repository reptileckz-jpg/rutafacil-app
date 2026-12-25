/* 86 · Extra negativo = cobro al chofer (no bono) */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';var c=S.choferes.filter(x=>x.puesto==='chofer')[0];var d=document.createElement('div');d.innerHTML='<input id="bn_'+c.id+'" value="-200"><input id="bm_'+c.id+'" value="Cobro que no anotó"><button data-act="bono" data-id="'+c.id+'">x</button>';document.body.appendChild(d);
 var nb=(S.bonos||[]).length,nf=(S.faltantes||[]).length;d.querySelector('button').click();
 var f=S.faltantes[S.faltantes.length-1];return {bon:(S.bonos||[]).length-nb,fal:S.faltantes.length-nf,m:f&&f.m,ch:f&&f.ch===c.id}});
ok(r.bon===0&&r.fal===1&&r.m===200&&r.ch,'con signo menos se anota como cobro, no como bono',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
