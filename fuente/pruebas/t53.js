/* 53 · reportes urgentes: dinero en textos ($1,060), tutorial debajo del precio, Corregir tras cancelar, "No pude tomarla" repetida, total de gasolina, marca de fotos igual en los celulares */
const {chromium}=require('playwright');let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
(async()=>{const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:390,height:844}})).newPage();p.on('pageerror',e=>errs.push(String(e)));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(900);
let r=await p.evaluate(()=>({a:'<b>Cajas que salieron</b>'.replace(/(<b>Cajas que salieron)/,'<i>'+money(1060)+'</i>$1'),b:'xAy'.replace(/(A)/,'[$1]'),c:'xAy'.replace('A','$1,060'),d:'ab'.replace(/(a)(b)/,'$2$1'),e:'q'.replace(/q/,money(1500.5))}));
ok(r.a==='<i>$1,060</i><b>Cajas que salieron</b>'&&r.b==='x[A]y'&&r.c==='x$1,060y'&&r.d==='ba'&&r.e==='$1,500.50','el dinero se pega tal cual y los moldes $1 $2 siguen funcionando',r);
/* tutorial + precio */
r=await p.evaluate(()=>{window.__pr24Test=1;S.role='admin';S.pinOk[pinKey()]=true;S.precio.conf='';try{delete S.pr24}catch(e){}localStorage.removeItem('pr24');PR24.v=null;PR24.d50=0;PR24.m50=null;S.tut={k:'admin',i:0};render();return {pr:!!document.getElementById('pr24ov'),tut:!!document.getElementById('tutov')}});
ok(r.pr&&!r.tut,'con la ventana del precio abierta el tutorial espera (no la tapa ni bloquea)',r);
r=await p.evaluate(()=>{var bt=document.querySelector('#pr24ov [data-act="pr24ayer"]')||document.querySelector('#pr24ov [data-act]');var a=bt&&bt.dataset.act;if(bt)bt.click();render();var otra=[...document.querySelectorAll('[role=dialog]')].some(d=>d.id!=='tutov'&&d.getClientRects().length);return {a,pr:!!document.getElementById('pr24ov'),tut:!!document.getElementById('tutov'),otra}});
ok(!r.pr&&(r.tut||r.otra)&&!(r.tut&&r.otra),'al tocar la ventana del precio responde, se cierra y luego sale el tutorial (o la siguiente ventana, una a la vez)',r);
r=await p.evaluate(()=>{S.tut=null;render();return FALLO77.n});ok(r===0,'sin fallas al dibujar',r);
r=await p.evaluate(()=>{S.role='rep';S.salida.ok=true;cancL().push({c:S.cli[0].id,n:'X',R:4,M:0,total:1060,cobro:1060,mot:'prueba',h:'10:00',ch:+S.chofHoy,f:iso(TODAY)});S.tab.rep='cierre';S.cierreP=0;render();var m=document.querySelector('main');var r={sig:!!m.querySelector('.wz-nav [data-act="cipaso"]'),esc:m.querySelectorAll('.wz-hide [data-act="cipaso"],.wz-hide [data-act="enviar"]').length};S.tab.rep='ruta';S.role='admin';render();return r});
ok(r.sig&&!r.esc,'con una entrega cancelada de $1,060 el cierre sí tiene "Siguiente"',r);
/* "No pude tomarla" */
r=await p.evaluate(()=>{var a=sinFotoURL('Está muy oscuro'),b2=sinFotoURL('Está muy oscuro');return {dif:a!==b2,svg:/^data:image\/svg\+xml/.test(a)}});ok(r.dif&&r.svg,'"No pude tomarla" con el mismo motivo: cada imagen es distinta',r);
/* Corregir tras cancelar */
r=await p.evaluate(()=>{S.role='rep';S.salida.ok=true;var C=S.cli.filter(c=>!c.oculto).slice(0,3).map(c=>c.id);S.stops=C.map(c=>({c}));S.log=[];S.entSnap={};
 C.forEach(function(c,i){S.log.push({c:c,R:i+2,M:0,total:100*(i+1),pago:0,abono:0,V:0});S.stops[i].done=true;S.stops[i].logI=i;S.entSnap[i]={c:c,i:i,cli:{},inv:{},stop:{c:c},d:{}}});
 var bt=document.createElement('button');bt.dataset.act='cancelent';bt.dataset.i='0';bt.dataset.ok='1';var t=document.createElement('textarea');t.id='cmot';t.value='me equivoqué de cliente';document.body.appendChild(t);document.body.appendChild(bt);bt.click();bt.remove();t.remove();return C});
await p.waitForTimeout(80);
r=await p.evaluate((C)=>{var k=Object.keys(S.entSnap).map(Number).sort();return {n:S.log.length,snap:k.map(i=>S.entSnap[i].c),log:S.log.map(l=>l.c),C}},r);
ok(r.n===2&&JSON.stringify(r.snap)===JSON.stringify(r.log),'al cancelar, el respaldo de cada entrega sigue con su cliente',r);
r=await p.evaluate(()=>{var T=[],_t=toast;toast=function(x){T.push(x);return _t.apply(this,arguments)};S.entSnap[1]={c:-5};var si=S.stops.findIndex(s=>s.logI===1);entCorregir(si);toast=_t;return {T:T.join('|'),corr:!!S.corrigiendo}});
ok(/no se puede corregir/.test(r.T)&&!r.corr,'"Corregir" no abre si el respaldo es de otro cliente',r);
/* gasolina */
r=await p.evaluate(()=>{var T=[],_t=toast;toast=function(x){T.push(x);return _t.apply(this,arguments)};var v=vehHoy();v.capL=80;S.cierre.tankIni='1/8';var R={};
 [['2000'],['980']].forEach(function(x){S.rc={tipo:v.comb,precio:'24.50',litros:'40',total:x[0],manual:true,foto:'data:image/jpeg;base64,AA'};T.length=0;var bt=document.createElement('button');bt.dataset.act='recargar';document.getElementById('root').appendChild(bt);bt.click();R[x[0]]=T.join('|')});toast=_t;return R});
ok(/El total no cuadra: 40 litros × \$24\.50 = \$980/.test(r['2000']),'40 L × $24.50 con total $2,000: no se acepta',r);
ok(/Recarga registrada/.test(r['980']),'con el total correcto ($980) se registra',r);
/* marcas de fotos */
r=await p.evaluate(()=>{var x='data:image/jpeg;base64,FOTO53';NB._fid[x]='my05aaaa-1';var a=nbFotoMarca(x);nbPonFoto(FOTO_MARCA+'my01bbbb-1⟧',x);var b2=nbFotoMarca(x);nbPonFoto(FOTO_MARCA+'my09cccc-1⟧',x);var c=nbFotoMarca(x);return {a,b:b2,c}});
ok(/my05aaaa/.test(r.a)&&/my01bbbb/.test(r.b)&&/my01bbbb/.test(r.c),'la misma foto queda con la marca más vieja en los dos celulares (ya no se suben una a otra)',r);
r=await p.evaluate(async()=>{S.role='admin';render();var i=document.createElement('input');i.id='t53in';document.getElementById('root').appendChild(i);i.focus();var n=0,_r=render;render=function(){n++;return _r.apply(this,arguments)};nbRender();var n1=n;await new Promise(z=>setTimeout(z,700));var n2=n;i.blur();await new Promise(z=>setTimeout(z,700));var n3=n;render=_r;return {n1,n2,n3}});
ok(r.n1===0&&r.n2===0&&r.n3>=1,'lo que llega de la nube no redibuja mientras escribes; se dibuja al salir del campo',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
