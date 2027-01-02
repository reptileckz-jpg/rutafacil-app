/* 91 · Google Maps principal también en chico: se prende solo, estilo oscuro según tema de la app,
   tráfico, sin internet o con 2 fallas seguidas cae al respaldo Leaflet y anota la falla.
   No toca dinero. (Como gmin.js: GMAPA de mentira, sin llave.) */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage({viewport:{width:400,height:880}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{window.__pnTest=1;window.PN_GMAPS=true;window.__gm={made:0,destroyed:0,mk:0,pl:0,fail:false,trafico:false,estilos:null};
 window.Capacitor={isNativePlatform:()=>true,Plugins:{}};
 window.GMAPA={create:o=>{window.__gm.estilos=o.config&&o.config.styles;return window.__gm.fail?Promise.reject(new Error('x')):(window.__gm.made++,Promise.resolve({addMarkers:L=>{window.__gm.mk+=L.length;return Promise.resolve(L.map((x,i)=>String(i)))},addPolylines:L=>{window.__gm.pl+=L.length;return Promise.resolve(['p'])},removeMarkers:()=>Promise.resolve(),removePolylines:()=>Promise.resolve(),setCamera:()=>Promise.resolve(),enableCurrentLocation:()=>Promise.resolve(),enableTrafficLayer:v=>{window.__gm.trafico=v},updateMapBounds:()=>{},destroy:()=>{window.__gm.destroyed++;return Promise.resolve()}}))}};
 window.L={map:function(){return {remove(){},invalidateSize(){},fitBounds(){},setView(){}}},layerGroup:()=>({addTo(){return this},clearLayers(){},addLayer(){}}),tileLayer:()=>({on(){},addTo(){}}),marker:()=>({bindTooltip(){return this}}),polyline:()=>({}),divIcon:()=>({})}});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
/* (unión) Personal ya no trae mapa: se pone una tarjeta con el mapa de la app (mapaVivoHTML), como en t28 */
await p.evaluate(()=>{window.pon91=function(){var d=document.createElement('div');d.className='card';d.innerHTML=mapaVivoHTML('prueba91',{pts:[{lat:19.5,lng:-96.9,t:'1',n:'Uno'},{lat:19.52,lng:-96.93,t:'2',n:'Dos'}],line:[{lat:19.5,lng:-96.9},{lat:19.52,lng:-96.93}],marks:[]},260);document.querySelector('main').prepend(d);gmRevisa()}});
const ev=(f,a)=>p.evaluate(f,a),W=ms=>p.waitForTimeout(ms);

let r=await ev(()=>({inline:window.__gmInline,osc:oscuro91()}));
ok(r.inline===1,'el mapa de Google en chico se prende solo (sin __gmInline a mano)',r);

await ev(()=>{S.role='admin';S.pinOk[pinKey()]=true;S.popVisto={admin:iso(TODAY)};S.tab.admin='personal';render();pon91();window.scrollTo(0,0)});await W(700);
r=await ev(()=>({n:GMI.length,made:__gm.made,mk:__gm.mk,trafico:__gm.trafico,tag:!!document.querySelector('.mapviv.gnat capacitor-google-map')}));
ok(r.n>=1&&r.made>=1&&r.mk>0&&r.tag,'Google dentro de la pantalla con pines',r);
ok(r.trafico===true,'capa de tráfico prendida',r);

/* modo oscuro: el mapa se recrea con estilo oscuro */
await ev(()=>{document.documentElement.setAttribute('data-theme','dark')});await W(900);
r=await ev(()=>({n:GMI.length,estilos:!!(__gm.estilos&&__gm.estilos.length>10),osc:oscuro91()}));
ok(r.osc&&r.estilos&&r.n>=1,'en modo oscuro el mapa nace oscuro y sigue montado',r);
await ev(()=>{document.documentElement.setAttribute('data-theme','light')});await W(900);
r=await ev(()=>({n:GMI.length,estilos:__gm.estilos}));
ok(r.n>=1&&!r.estilos,'de vuelta en claro, sin estilo oscuro',r);

/* scroll: el hueco sigue y la pantalla no se traba */
let clip1=await ev(()=>(document.querySelector('body>.gmhole')||{style:{}}).style.clipPath);
await ev(()=>window.scrollBy(0,250));await W(250);
let clip2=await ev(()=>(document.querySelector('body>.gmhole')||{style:{}}).style.clipPath);
ok(clip1&&clip2&&clip1!==clip2,'al deslizar, el hueco del mapa se mueve con la pantalla');

/* sin internet: respaldo; al volver, Google otra vez */
await p.context().setOffline(true);await W(400);
r=await ev(()=>({n:GMI.length,ok91:inlineOk91()}));
ok(r.n===0,'sin internet se quita Google y queda el respaldo',r);
await p.context().setOffline(false);await W(900);
r=await ev(()=>({n:GMI.length}));
ok(r.n>=1,'al volver el internet, Google se monta solo',r);

/* 2 fallas seguidas: pausa y respaldo, falla anotada */
await ev(()=>{__gm.fail=true;S.tab.admin='bodega';render()});await W(300);
await ev(()=>{S.tab.admin='personal';render();pon91()});await W(700);
await ev(()=>{S.tab.admin='bodega';render();S.tab.admin='personal';render();pon91()});await W(700);
r=await ev(()=>({ok91:inlineOk91(),prob:(S.probs||[]).some(x=>/respaldo/.test(x.txt||x.t||''))}));
ok(r.ok91===false,'dos fallas seguidas: inline pausado, respaldo manda',r);

ok(errs.length===0,'sin errores de página',errs);
console.log(nOK+' OK · '+nF+' FAIL');await b.close();process.exit(nF?1:0)})();
