/* 102 · Ventanita nativa embebida: el mapa chico deja de ir bajo el WebView (desfase en
   scroll rápido) y pasa a vista nativa opaca en su espacio reservado, sincronizada con
   el scroll desde Android. La parte nativa se verifica en teléfono (Redmi/Moto Z). */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>({
  css:B102.css102,
  visible:B102.debeVerse102({w:359,h:260,arriba:106,abajo:366,clipArriba:90,clipAbajo:708}),
  tapado:B102.debeVerse102({w:359,h:260,arriba:106,abajo:366,clipArriba:90,clipAbajo:708,tapado:true})
}));
ok(/b102-reserva\{background:var\(--surface\)/.test(r.css),'reserva opaca, sin hueco transparente',r);
ok(r.visible===true&&r.tapado===false,'decisión de visibilidad');
/* (unión) con el plugin de mentira: solo se abre con llave, sin bloqueo y sin apagarlo en Ajustes; y se quita al salir */
await p.close();
for(const llave of [false,true]){const q=await b.newPage({viewport:{width:400,height:880}});q.on('pageerror',e=>errs.push(e.message));
 await q.addInitScript(k=>{window.__pnTest=1;window.PN_GMAPS=k;window.__v={m:0,o:0,on:false,g:0};window.GMAPA={create:()=>Promise.reject(new Error('x'))};
  window.Capacitor={isNativePlatform:()=>true,Plugins:{RutaNativa:{addListener(){},mapaNativo:()=>{__v.g++;return Promise.resolve()},mapaEmbebidoMostrar:o=>{__v.m++;__v.on=true;return Promise.resolve()},mapaEmbebidoOcultar:()=>{__v.o++;__v.on=false;return Promise.resolve()}}}}},llave);
 await q.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await q.waitForTimeout(700);
 const ev=(f,a)=>q.evaluate(f,a),W=ms=>q.waitForTimeout(ms);
 const pon=()=>ev(()=>{var d=document.createElement('div');d.className='card';d.innerHTML=mapaVivoHTML('prueba102',{pts:[{lat:19.5,lng:-96.9,t:'1',n:'Uno'}],line:[],marks:[]},260);var c=document.querySelector('main>.card');c?c.after(d):document.querySelector('main').prepend(d);window.scrollTo(0,0);B102.barre102();B106.barreVentanita106()});
 await ev(()=>{S.role='admin';S.encOn=false;S.pinOk[pinKey()]=true;S.tutVisto={admin:true,rep:true};S.popVisto={admin:iso(TODAY)};S.tab.admin='mas';render()});await pon();await W(200);
 r=await ev(()=>({on:__v.on,m:__v.m,res:!!document.querySelector('.b102-reserva')}));
 if(!llave){ok(!r.on&&r.m===0&&!r.res,'sin llave de Google no se abre la ventanita (se queda el mapa de respaldo)',r);await q.close();continue}
 ok(r.on&&r.res,'con llave, la ventanita se abre',r);
 await ev(()=>{localStorage.setItem('gmapsNo','1');B102.barre102()});r=await ev(()=>({on:__v.on,res:!!document.querySelector('.b102-reserva')}));ok(!r.on&&!r.res,'si Google se apaga en Ajustes, se quita y el espacio no queda en blanco',r);
 await ev(()=>{localStorage.removeItem('gmapsNo');B102.barre102()});const on2=await ev(()=>__v.on);
 await ev(()=>{var g=_pin;_pin={modo:'entrar'};window.__g=g;B102.barre102()});r=await ev(()=>({on:__v.on}));ok(on2&&!r.on,'con la pantalla bloqueada la ventanita no tapa el PIN',r);
 await ev(()=>{_pin=window.__g});
 /* chofer: se muestra en Ruta y al cambiar de pestaña desaparece */
 await ev(()=>{S.role='rep';S.chofHoy=S.choferes.filter(c=>c.puesto==='chofer')[0].id;S.pinOk[pinKey()]=true;S.salida.ok=true;S.cierre.sent=false;S.tab.rep='ruta';render()});await ev(()=>{if(!document.querySelector('main [data-vivo]'))window.__falta=1});if(await ev(()=>!!window.__falta))await pon();
 await ev(()=>{document.querySelector('main [data-vivo]').scrollIntoView({block:'center'});B106.barreVentanita106()});await W(100);r=await ev(()=>({on:__v.on}));ok(r.on,'chofer en Ruta: la ventanita se ve',r);
 await ev(()=>{S.tab.rep='nota';render()});await W(700);r=await ev(()=>({on:__v.on,hay:!!document.querySelector('main [data-vivo]')}));ok(!r.on||r.hay,'chofer en otra pestaña: la ventanita se quita, no se queda encima',r);
 await q.close()}
ok(errs.length===0,'sin errores de página',errs);
console.log(nOK+' OK · '+nF+' FAIL');await b.close();process.exit(nF?1:0)})();
