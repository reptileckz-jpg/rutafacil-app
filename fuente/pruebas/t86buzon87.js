/* 87 · Maps no se abre solo tras cobrar; vuelta anterior solo para verla + pedir corrección; extras dueño 108:
   "Pagar del banco" dice el mes, "+" no tapa "Ganas", fin de encargado avisa y cobrarle pide motivo */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[],dialogos=[];p.on('pageerror',e=>errs.push(e.message));
p.on('dialog',async d=>{dialogos.push(d.message());if(/por transferencia \(del banco\)/.test(d.message()))await d.dismiss();else await d.accept()});
await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);

/* 1) Maps no se abre solo al tocar "Seguir con la ruta" tras la última entrega */
let r=await p.evaluate(()=>{S.role='rep';S.chofHoy=S.choferes.filter(c=>c.puesto==='chofer')[0].id;chCambiar(S.chofHoy);
 S.salida=S.salida||{};S.salida.ok=true;S.cierre=S.cierre||{};S.cierre.sent=false;
 S.log=[{c:S.cli[0].id,R:1,M:0,total:450,pago:450,abono:0}];S.stops=[{c:S.cli[0].id,done:true,logI:0}];
 if(S.bods&&S.bods[0]){S.bods[0].lat=19.5;S.bods[0].lng=-96.9}
 window.__abrio87=0;window.__open87=window.open;window.open=function(){window.__abrio87++;return null};
 S.tab.rep='entrega';var bt=document.createElement('button');bt.dataset.act='notaseguir';document.body.appendChild(bt);bt.click();S.tab.rep='ruta';
 return {termino:typeof fin21Termino==='function'&&fin21Termino(S),url:typeof fin21Url==='function'&&fin21Url()}});
await p.waitForTimeout(120);
r=await p.evaluate(()=>({abrio:window.__abrio87,toast:/Te abrí el camino/.test(document.getElementById('root').innerText+' '+(S.toast||''))}));
ok(r.abrio===0,'Maps NO se abre solo tras cobrar',r);ok(!r.toast,'sin aviso falso de "Te abrí el camino"',r);

/* 2) Vuelta anterior: se ve, explica y pide corrección sin tocar cuentas */
r=await p.evaluate(()=>{var hoy=S.rutaDia80||iso(TODAY),cli=S.cli[0];
 S.rutasHist=(S.rutasHist||[]).filter(x=>!(x&&x.parcial120&&x.f===hoy&&+x.ch===+S.chofHoy));
 S.rutasHist.push({f:hoy,ch:+S.chofHoy,n120:1,parcial120:1,log:[{c:cli.id,cn:cli.n,R:1,M:0,total:450,pago:450,abono:0}],res:null,enviado:true});
 S.cierre.sent=false;S.tab.rep='ruta';S.pinOk[pinKey()]=true;render();
 var card=document.querySelector('[data-k="prevB87_1"]');
 return {card:!!card,txt:card&&card.textContent.slice(0,220),corregir:!!(card&&card.querySelector('[data-act="corrnew"],[data-act="entcorr"]')),pedir:!!(card&&card.querySelector('[data-act="pedcorrB87"]')),logN:S.log.length,cred:cli.cred}});
ok(r.card&&/ya se cerró/.test(r.txt||''),'la vuelta 1 se ve en la vuelta 2 y dice que ya se cerró',r);
ok(!r.corregir&&r.pedir,'sin "Corregir" directo y con "Pedir corrección"',r);
r=await p.evaluate(()=>{window.__pedB87='eran 2 cajas, no 1';var antes={log:S.log.length,cred:S.cli[0].cred,av:(S.avPrecio||[]).length};
 document.querySelector('[data-act="pedcorrB87"]').click();
 return {antes:antes,log:S.log.length,cred:S.cli[0].cred,aviso:(S.avPrecio||[]).slice(-1)[0]}});
ok(/pide corregir una entrega de su vuelta 1 ya cerrada/.test(r.aviso||'')&&/eran 2 cajas/.test(r.aviso||''),'el aviso al administrador lleva cliente, vuelta y qué quedó mal',r);
ok(r.log===r.antes.log&&r.cred===r.antes.cred,'pedir corrección no cambia ninguna cuenta',r);
r=await p.evaluate(()=>{var n=(S.avPrecio||[]).length;document.querySelector('[data-act="pedcorrB87"]').click();return {n:n,n2:(S.avPrecio||[]).length}});
ok(r.n===r.n2,'pedir dos veces no duplica el aviso',r);

/* 3) "Pagar del banco" dice de qué mes */
r=await p.evaluate(()=>{S.role='admin';S.encOn=false;var d=new Date(TODAY.getTime());d.setMonth(d.getMonth()-4);
 S.fijos.push({n:'Renta87',m:1000,frec:'mensual',dia:15,pag:iso(d)});var i=S.fijos.length-1;
 var L=fijoAtras86(S.fijos[i]);var bt=document.createElement('button');bt.dataset.act='fijopag84b';bt.dataset.i=i;bt.textContent='🏦 Pagar del banco';
 document.body.appendChild(bt);render();
 var bt2=document.querySelector('[data-act="fijopag84b"][data-i="'+i+'"]');
 return {i:i,atras:L.length,mes:L.length?mesC86(L[0]):'',btn:bt2&&bt2.textContent}});
ok(r.atras>=2&&r.btn&&r.btn.indexOf(r.mes)>-1,'el botón dice el mes del pago más viejo',r);
await p.evaluate((i)=>{var bt=document.querySelector('[data-act="fijopag84b"][data-i="'+i+'"]');
 bt.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));bt.click()},r.i);
await p.waitForTimeout(120);
ok(dialogos.some(m=>/Renta87 de \w{3} \d+ por transferencia/.test(m)&&/pago más viejo/.test(m)),'la pregunta dice de qué mes es y que es el más viejo',dialogos.slice(-1));

/* 4) El "+" no tapa "Ganas" */
r=await p.evaluate(()=>{S.role='admin';S.tab.admin='inicio';S.dOpen.preciodia=true;render();
 var th=Array.prototype.filter.call(document.querySelectorAll('main th'),x=>x.textContent.trim()==='Ganas')[0];
 var fab=document.querySelector('.fab');
 return {th:!!th,nowrap:th&&th.style.whiteSpace,fab:fab&&fab.style.display}});
ok(r.th&&r.nowrap==='nowrap'&&r.fab==='none','con la tabla de Precio de hoy, "Ganas" no se parte y el "+" se esconde',r);

/* 5a) Fin de encargado por fecha avisa una sola vez */
r=await p.evaluate(()=>{var ch=S.choferes.filter(c=>c.puesto==='chofer')[0].id;
 var ayer=iso(new Date(TODAY.getTime()-864e5)),antes=iso(new Date(TODAY.getTime()-10*864e5));
 S.enc={ch:ch,desde:antes,hasta:ayer};S.rutaAv=S.rutaAv||{};S.rutaAv[ch]=[];render();render();
 return {av:(S.rutaAv[ch]||[]).filter(t=>/Ya no eres encargado/.test(t))}});
ok(r.av.length===1,'al vencerse el encargo le llega un solo aviso al chofer',r);

/* 5b) Cobrarle sin motivo no se registra; con motivo sí y le llega */
r=await p.evaluate(()=>{S.role='admin';var c=S.choferes.filter(x=>x.puesto==='chofer')[0];
 var w=document.createElement('div');w.innerHTML='<input id="bn_'+c.id+'" value="50"><input id="bm_'+c.id+'" value="">'
  +'<button data-act="cobroB87" data-id="'+c.id+'">Cobrarle</button>';document.body.appendChild(w);
 var n0=S.faltantes.length;w.querySelector('button').click();
 return {id:c.id,n0:n0,n1:S.faltantes.length}});
ok(r.n0===r.n1,'cobrarle sin motivo no registra nada',r);
r=await p.evaluate((id)=>{document.getElementById('bm_'+id).value='Caja rota87';
 document.querySelector('[data-act="cobroB87"][data-id="'+id+'"]').click();
 var f=S.faltantes.slice(-1)[0];
 return {txt:f&&f.txt,m:f&&f.m,av:((S.rutaAv||{})[id]||[]).slice(-1)[0]}},r.id);
ok(r.txt==='Caja rota87'&&r.m===50&&/Caja rota87/.test(r.av||''),'con motivo se registra y al chofer le llega monto y motivo',r);

ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
