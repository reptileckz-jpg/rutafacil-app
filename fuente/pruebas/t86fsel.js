/* 86 · 187 · "Falta la foto" marca la foto, no "Kilos de macho"; "Escoge por qué no cuadra" no abre el teclado en otra casilla */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const prueba=(msg,sel)=>p.evaluate(async([msg,sel])=>{var w=document.getElementById('w87');if(w)w.remove();w=document.createElement('div');w.id='w87';w.setAttribute('role','dialog');
 w.innerHTML='<div class="field"><label>Kilos de macho</label><input id="kgm87"></div><label for="cbF87" id="lf87">Foto</label>';document.body.appendChild(w);
 window._faltaSel=sel;toast(msg);await new Promise(r=>setTimeout(r,200));var k=document.getElementById('kgm87').closest('.field').classList.contains('falta'),f=document.getElementById('lf87').classList.contains('falta');w.remove();return {k,f}},[msg,sel]);
let r=await prueba('Falta la foto de la fruta mala que te llevas','#lf87');ok(!r.k&&r.f,'marca la foto y no los kilos',r);
r=await prueba('Escoge por qué no cuadra',null);ok(!r.k,'no marca los kilos',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
