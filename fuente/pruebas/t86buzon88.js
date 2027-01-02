/* 88 · (unión: la capa 88 de Pecas se quitó porque la 1.0.136 ya trae lo mismo, arreglos 215 y 216 de tema-buzon86;
   esta prueba se quedó para comprobar que esos arreglos cubren sus casos) cierre de la vuelta 2 tras cambio por fruta mala, caída de corrForm con S.corr={}, comisión $20 doble,
   tarjeta "¿solo abonó?" solo si quedó debiendo y confirmación con la deuda de hoy */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[],dialogos=[];p.on('pageerror',e=>errs.push(e.message));
p.on('dialog',async d=>{dialogos.push(d.message());await d.dismiss()});
await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);

/* 1) Vuelta 2 tras cambio por fruta mala en la vuelta 1: regresa 1 llena, no 0 */
let r=await p.evaluate(()=>{var hoy=iso(TODAY),ch=S.choferes.filter(c=>c.puesto==='chofer')[0];
 S.role='rep';S.chofHoy=ch.id;chCambiar(S.chofHoy);S.rutaDia80=hoy;
 S.salida=S.salida||{};S.salida.ok=true;S.cierre=S.cierre||{};S.cierre.sent=false;S.cierre.salioR=2;S.cierre.salioM=0;
 S.log=[{c:S.cli[0].id,R:1,M:0,V:0,total:450,pago:450,abono:0}];
 S.cambios=[{c:S.cli[1].id,R:1,M:0,f66:hoy,ch66:ch.id,dev:1,vPrev86:1}];
 S.rutasHist=(S.rutasHist||[]).filter(x=>!(x&&x.parcial120&&x.f===hoy&&+x.ch===+ch.id));
 S.rutasHist.push({f:hoy,ch:ch.id,n120:1,parcial120:1,log:[{c:S.cli[1].id,R:1,M:0,total:450,pago:450,abono:0}],res:{cbR:1,cbM:0},enviado:true});
 var r1=cierreRes();
 S.cambios.push({c:S.cli[0].id,R:1,M:0,f66:hoy,ch66:ch.id});
 var r2=cierreRes();S.cambios.pop();
 return {reg1:r1.reg,cb1:r1.cbR,reg2:r2.reg,cb2:r2.cbR}});
ok(r.reg1===1&&r.cb1===0,'vuelta 2: salieron 2, entregadas 1, regresa 1 llena (antes decía 0)',r);
ok(r.reg2===0&&r.cb2===1,'un cambio nuevo de la vuelta 2 sí se resta en su cierre',r);

/* 2) S.corr = {} ya no truena al dibujar */
r=await p.evaluate(()=>{S.corr={};var h=null,e=null;try{h=corrForm()}catch(er){e=er.message}
 var trasForm=S.corr;S.corr={};S.tab.rep='ruta';S.pinOk[pinKey()]=true;render();
 return {h:h,e:e,trasForm:trasForm,trasRender:S.corr,logN:S.log.length}});
ok(!r.e&&r.h===''&&r.trasForm===null&&r.trasRender===null&&r.logN===1,'corrForm con S.corr={} no truena, descarta la corrección y no pierde la venta',r);

/* 3) Comisión doble: la venta recuperada ya pagada no suma otra vez y lo registrado se corrige una sola vez */
r=await p.evaluate(()=>{S.role='admin';S.encOn=false;var ch=S.choferes.filter(c=>c.puesto==='chofer')[0];
 ch.sz={tipo:'base',comC:20,comK:0,comP:0};
 var d=function(n){var x=new Date(TODAY.getTime()-n*864e5);return iso(x)};
 var ini=d(12),hasta=d(6),antes=d(7);
 ch.comPag86={ini:ini,hasta:hasta,ids:['otra-venta88']};
 S.rutasHist=(S.rutasHist||[]).filter(x=>!(x&&+x.ch===+ch.id&&x.f>=ini&&x.f<=hasta));
 S.rutasHist.push({f:antes,ch:ch.id,log:[{c:S.cli[0].id,R:1,M:0,total:450,pago:450,abono:0}]});
 S.pagosSueldo=(S.pagosSueldo||[]).filter(x=>!(x&&+x.ch===+ch.id&&x.ini===ini));
 S.pagosSueldo.push({ch:ch.id,f:hasta,ini:ini,fin:hasta,m:1000});
 var f1=comFalta86(ch),hist1=S.hist.filter(x=>/ya estaba pagada/.test(x.x)).length;
 var f2=comFalta86(ch),hist2=S.hist.filter(x=>/ya estaba pagada/.test(x.x)).length;
 S.rutasHist.push({f:hasta,ch:ch.id,log:[{c:S.cli[1].id,R:1,M:0,total:450,pago:450,abono:0,folio107:'B-0088',h:'15:00'}]});
 var f3=comFalta86(ch);
 return {m1:f1.m,ids:ch.comPag86.ids,hist1:hist1,m2:f2.m,hist2:hist2,m3:f3.m}});
ok(r.m1===0&&r.m2===0,'la venta recuperada ya pagada no suma $20, ni al volver a preguntar',r);
ok(r.m3===20,'la venta del sábado después de pagar sí suma su comisión ($20)',r);

/* 4) La tarjeta solo pregunta si quedó debiendo */
r=await p.evaluate(()=>{S.role='admin';S.encOn=false;S.tab.admin='inicio';var a=S.cli[0],z=S.cli[1];a.cred=270;
 var ch=S.choferes.filter(c=>c.puesto==='chofer')[0].n;
 S.avPrecio=['URGENTE: '+z.n+' quedó con deuda de $0 (abonó $336, antes debía $336) y se fue SIN ticket (no tiene WhatsApp): confírmalo con el cliente · entregó '+ch,
  'URGENTE: '+a.n+' quedó con deuda de $250 (abonó $200, antes debía $450) y se fue SIN ticket (no tiene WhatsApp): confírmalo con el cliente · entregó '+ch];
 render();var card=document.querySelector('[data-x="ab86"]');
 return {cli:a.n,otro:z.n,card:card&&card.textContent.slice(0,240),av:S.avPrecio.length}});
ok(r.card&&r.card.indexOf(r.cli)>-1&&r.card.indexOf(r.otro)<0,'la tarjeta ya no pregunta por quien pagó todo (336 de 336)',r);

/* 5) La confirmación usa la deuda de hoy */
dialogos.length=0;await p.evaluate(()=>{window.__ab86='500';document.querySelector('[data-act="ab86mas"]').click()});await p.waitForTimeout(150);
await p.waitForTimeout(120);
ok(dialogos.some(m=>/queda en \$20(\.00)?\)/.test(m)),'la confirmación dice que queda en $20, no en $0',dialogos.slice(-1));

ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
