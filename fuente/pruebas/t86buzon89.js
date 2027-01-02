/* 89 · ventanas emergentes con el diseño de la app: ninguna pregunta sale como diálogo nativo de Android.
   Guarda, elección (Aceptar/Cancelar con su texto), prompt con campo propio, alert propio y dos preguntas
   seguidas en orden. Nada se registra antes de contestar y cada acción se hace una sola vez. */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[],dialogos=[];p.on('pageerror',e=>errs.push(e.message));
p.on('dialog',async d=>{dialogos.push(d.message());await d.dismiss()});
await p.addInitScript(()=>{window.__pnTest=1;window.__b89si=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);

/* 1) Guarda: sale la ventana propia, no se hace nada hasta contestar, sí = una sola vez */
let r=await p.evaluate(()=>{window.__veces89=0;var b=document.createElement('button');b.dataset.act='guard89';b.textContent='Pagar';
 b.addEventListener('click',function(){if(!confirm('¿Registrar el pago de $100?'))return;window.__veces89++;});
 document.body.appendChild(b);recB89={tipo:'click',act:'guard89',id:null,ds:{act:'guard89'},vals:{}};b.click();
 var o=document.getElementById('b89ov');return {ventana:!!o,veces:window.__veces89,diseno:o?/var\(--surface\)/.test(o.innerHTML)&&/class="btn/.test(o.innerHTML):false}});
ok(r.ventana&&r.veces===0,'guarda: ventana propia y nada registrado antes de contestar',r);
ok(r.diseno,'la ventana usa la tarjeta y los botones de la app');
await p.click('#b89ov [data-b89="si"]');await p.waitForTimeout(80);
r=await p.evaluate(()=>({veces:window.__veces89,ventana:!!document.getElementById('b89ov')}));
ok(r.veces===1&&!r.ventana,'guarda: al decir sí se registra una sola vez y la ventana se cierra',r);

/* 2) Tocar fuera cancela, como el nativo */
r=await p.evaluate(()=>{window.__veces89=0;recB89={tipo:'click',act:'guard89',id:null,ds:{act:'guard89'},vals:{}};
 document.querySelector('[data-act="guard89"]').click();return {ventana:!!document.getElementById('b89ov')}});
await p.click('#b89ov',{position:{x:5,y:5}});await p.waitForTimeout(80);
r=await p.evaluate(()=>({veces:window.__veces89,ventana:!!document.getElementById('b89ov')}));
ok(r.veces===0&&!r.ventana,'tocar fuera cancela y no se registra nada',r);

/* 3) Elección: los botones dicen qué hace cada uno y ninguna rama corre antes */
r=await p.evaluate(()=>{window.__rama89='';var b=document.createElement('button');b.dataset.act='elec89';
 b.addEventListener('click',function(){try{var si=confirm('¿De dónde salió?\n\nAceptar = sí, de la caja.\nCancelar = te pregunto si fue del banco.');window.__rama89=si?'caja':'banco';}catch(e){if(!e.__b89)throw e;}});
 document.body.appendChild(b);recB89={tipo:'click',act:'elec89',id:null,ds:{act:'elec89'},vals:{}};b.click();
 var o=document.getElementById('b89ov');return {rama:window.__rama89,txt:o?o.textContent:''}});
ok(r.rama===''&&/Sí, de la caja/.test(r.txt)&&/Te pregunto si fue del banco/.test(r.txt),'elección: botones con su texto y ninguna rama antes de contestar',r);
await p.click('#b89ov [data-b89="no"]');await p.waitForTimeout(80);
r=await p.evaluate(()=>window.__rama89);
ok(r==='banco','elección: cancelar ejecuta solo la rama de banco, una vez',r);

/* 4) Prompt con campo propio */
r=await p.evaluate(()=>{window.__texto89=null;var b=document.createElement('button');b.dataset.act='prompt89';
 b.addEventListener('click',function(){var v=prompt('¿Quién te prestó? (nombre o banco)');if(!v)return;window.__texto89=v;});
 document.body.appendChild(b);recB89={tipo:'click',act:'prompt89',id:null,ds:{act:'prompt89'},vals:{}};b.click();
 return {campo:!!document.getElementById('b89in')}});
ok(r.campo,'prompt: campo de texto en la ventana propia',r);
await p.fill('#b89in','Banco Prueba');await p.click('#b89ov [data-b89="si"]');await p.waitForTimeout(80);
r=await p.evaluate(()=>window.__texto89);
ok(r==='Banco Prueba','prompt: el texto llega al flujo',r);

/* 5) Alert propio */
await p.evaluate(()=>alert('Falta explicar por qué no cuadra el efectivo ($50.00).'));
r=await p.evaluate(()=>{var o=document.getElementById('b89ov');return {ventana:!!o,txt:o?o.textContent:''}});
ok(r.ventana&&/Entendido/.test(r.txt),'alert: ventana propia con Entendido',r);
await p.click('#b89ov [data-b89="si"]');await p.waitForTimeout(50);

/* 6) Dos preguntas seguidas (prompt + confirm) en orden, registro una vez */
r=await p.evaluate(()=>{window.__seq89=[];var b=document.createElement('button');b.dataset.act='doble89';
 b.addEventListener('click',function(){var a=prompt('¿Cuánto pagaste para liquidar el crédito de Camión? (la app calcula $500.00)','500');if(a==null)return;
  if(!confirm('¿Registrar que pagaste $'+a+' de la caja para liquidar el crédito de Camión?'))return;window.__seq89.push(a);});
 document.body.appendChild(b);recB89={tipo:'click',act:'doble89',id:null,ds:{act:'doble89'},vals:{}};b.click();
 return {campo:!!document.getElementById('b89in')}});
await p.fill('#b89in','450');await p.click('#b89ov [data-b89="si"]');await p.waitForTimeout(80);
r=await p.evaluate(()=>({ventana:!!document.getElementById('b89ov'),seq:window.__seq89}));
ok(r.ventana&&r.seq.length===0,'doble: la segunda pregunta sale sin registrar todavía',r);
await p.waitForTimeout(900); /* una persona lee la segunda pregunta; dos toques en el mismo lugar en menos de medio segundo se toman como uno */
await p.click('#b89ov [data-b89="si"]');await p.waitForTimeout(80);
r=await p.evaluate(()=>window.__seq89);
ok(r.length===1&&r[0]==='450','doble: prompt + confirm en orden, registro una vez',r);

ok(dialogos.length===0,'ningún diálogo nativo salió en toda la prueba',dialogos);
ok(errs.length===0,'sin errores de página',errs);
console.log(nOK+' OK · '+nF+' FAIL');await b.close();process.exit(nF?1:0)})().catch(e=>{console.error(e);process.exit(1)});
