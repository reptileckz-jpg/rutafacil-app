/* 86 · otra vuelta: "Antes de salir" dice que ya trae fruta y pide solo lo que sube de más */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='rep';S.chofHoy=S.choferes.filter(c=>c.puesto==='chofer')[0].id;S.salida=S.salida||{};S.salida.ok=false;S.inv.reparto=1;S.inv.repartoKg=0;S.tab.rep='ruta';chCambiar(S.chofHoy);S.salida.ok=false;S.inv.reparto=1;S.inv.repartoKg=0;S.pinOk[pinKey()]=true;S.pinOk['c:'+S.chofHoy]=true;render();var bb=document.querySelector('[data-act="bienvgo"]');if(bb)bb.click();S.vehHoy=S.veh[0].id;salPon124(5);render();
 var inp=document.getElementById('salR');var n=document.getElementById('ot86');return {inp:!!inp,nota:n&&n.textContent,lab:document.querySelector('label[for=salR]').textContent}});
if(!r.inp){r=await p.evaluate(()=>{for(let i=0;i<8&&!document.getElementById('salR');i++){S.salida.paso=i;render()}var inp=document.getElementById('salR');var n=document.getElementById('ot86');return {inp:!!inp,paso:S.salida.paso,nota:n&&n.textContent,lab:document.querySelector('label[for=salR]').textContent}})}
ok(r.inp&&/Ya llevas 1 caja/.test(r.nota||''),'avisa que ya trae 1 caja',r);ok(/SUBES de más/.test(r.lab||''),'el campo dice "que SUBES de más"',r);
r=await p.evaluate(()=>{S.inv.reparto=0;render();return !!document.getElementById('ot86')});ok(!r,'sin fruta en el camión no sale el aviso');
r=await p.evaluate(()=>{S.inv.reparto=2;S.salida.R=0;salPon124(6);render();var rs=document.querySelector('main .card.good');return rs&&rs.textContent});
ok(/2 \(ya traías 2\)/.test(r||''),'"Revisa antes de salir" cuenta lo que ya trae',r&&r.slice(0,200));
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
