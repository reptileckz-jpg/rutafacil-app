/* 75 · correcciones: el dueño sí puede rechazar; si el chofer baja lo cobrado, escribe por qué y al dueño le llega URGENTE */
const {chromium}=require('playwright');let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
(async()=>{const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:412,height:900}})).newPage();p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
await p.addInitScript(()=>{window.__pnTest=1;window.__hora93=9});await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(800);
let r=await p.evaluate(()=>{S.role='admin';S.tab.admin='inicio';var c=S.cli[0];S.corrs=[{c:c.id,ch:'Danu',logI:0,est:'pend',old:{R:2,M:0,pago:540},nw:{R:1,M:0,pago:270}}];render();
 var b=document.querySelector('[data-act="corrno"][data-i="0"]');if(!b)return {sin:1,html:!!corrAdmCard()};b.click();return {est:S.corrs[0].est,h:S.hist.slice(-1)[0].x,card:!!document.querySelector('[data-act="corrno"][data-i="0"]')}});
ok(r.est==='no'&&/Rechazó la corrección/.test(r.h||'')&&!r.card,'el dueño rechaza la corrección: deja de estar por aprobar y queda en el historial',r);
r=await p.evaluate(()=>{S.role='rep';S.chofHoy=S.choferes.filter(c=>c.puesto==='chofer')[0].id;S.pinOk[pinKey()]=true;render();var c=S.cli[0];S.avPrecio.push(chofN(S.chofHoy)+' corrigió la entrega de '+c.n+': antes 2 cajas; ahora 1 caja');S.entCorr.push({c:c.id,antes:{R:2,M:0,total:540,pago:540},ahora:{R:1,M:0,total:270,pago:70},h:'10:00'});render();
 var o=!!document.getElementById('mot75ov');var av=S.avPrecio.filter(x=>/^URGENTE: .*corrigió la entrega/.test(x)).length;document.querySelector('[data-act="mot75ok"]').click();var sigue=!!document.getElementById('mot75ov');
 document.getElementById('mot75t').value='me equivoqué al escribir';document.querySelector('[data-act="mot75ok"]').click();return {o,av,sigue,fin:!!document.getElementById('mot75ov'),exp:S.avPrecio.slice(-1)[0],mot:S.entCorr.slice(-1)[0].mot75}});
ok(r.o&&r.av>=1,'si baja lo cobrado ($540 → $70): ventana "¿Por qué cambió…?" y aviso URGENTE',r);
ok(r.sigue&&!r.fin&&/explicó por qué corrigió/.test(r.exp||'')&&r.mot,'sin escribir no se cierra; con el motivo se manda al dueño',r);
r=await p.evaluate(()=>{var c=S.cli[0];S.entCorr.push({c:c.id,antes:{R:1,M:0,total:270,pago:270},ahora:{R:2,M:0,total:540,pago:540},h:'10:05'});render();return !!document.getElementById('mot75ov')});
ok(!r,'si la corrección sube lo cobrado no pregunta nada',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
