/* 94 · tutorial GUIADO dentro de la app: reemplaza el viejo (5+5 pasos, .fab y menu ya no
   existen), recorrido completo dueño 20 / chofer 16 desde Google Maps, hueco sobre el botón
   real, Atrás/Siguiente/Salir, Paso X de Y, navega solo, salta pasos sin elemento, oferta una
   vez, mismo lanzamiento tutver/Ajustes y Aprende la app, sin duplicar novedades d:/n: */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{window.__pnTest=1;window.__tut94si=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);

let r=await p.evaluate(()=>{
  var A=tut94Pasos('admin'),R=tut94Pasos('rep');
  return{a:A.length,r:R.length,mapaA:/mapa de Google/i.test(A[0][1]),mapaR:/mapa de Google/i.test(R[0][1]),
    tabs:A.every(x=>x[3])&&R.every(x=>x[3])};
});
ok(r.a===21&&r.r===16&&r.mapaA&&r.mapaR&&r.tabs,'guion completo por rol desde Google Maps',r);

r=await p.evaluate(()=>{
  S.role='admin';S.encOn=false;S.tab.admin='inicio';render();
  tutIniciar('admin');
  var ov=document.getElementById('tut94ov');
  return{hay:!!ov,txt:ov?ov.innerText.slice(0,200):'',tab:S.tab.admin,i:TUT94E&&TUT94E.i};
});
ok(r.hay&&/Paso 1 de 21/.test(r.txt)&&/Atrás/.test(r.txt)&&/Salir/.test(r.txt)&&/Siguiente/.test(r.txt),
  'dueño: burbuja Paso 1 de 21 con Atrás/Salir/Siguiente',r);
ok(r.tab==='rutas','navega solo a Rutas para el mapa',r.tab);

r=await p.evaluate(()=>{
  document.querySelector('[data-tut94="sig"]').click();
  var t1=document.getElementById('tut94ov').innerText.slice(0,80);
  document.querySelector('[data-tut94="atras"]').click();
  var t0=document.getElementById('tut94ov').innerText.slice(0,80);
  document.querySelector('[data-tut94="salir"]').click();
  return{t1:t1,t0:t0,fuera:!document.getElementById('tut94ov')&&!TUT94E,tab:S.tab.admin};
});
ok(/Paso 2 de 21/.test(r.t1)&&/Paso 1 de 21/.test(r.t0)&&r.fuera,'Siguiente/Atrás/Salir funcionan',r);

r=await p.evaluate(()=>{
  S.role='rep';S.tab.rep='ruta';render();tutIniciar('rep');
  var ov=document.getElementById('tut94ov');
  var txt=ov?ov.innerText.slice(0,120):'';
  tut94Salir();
  return{txt:txt,visto:tut94Visto()};
});
ok(/Paso 1 de 16/.test(r.txt)&&r.visto,'chofer: Paso 1 de 16 y queda marcado visto',r);

ok(!errs.length,'sin errores de página',errs.slice(0,3));
console.log('\n'+nOK+' OK · '+nF+' FAIL');
await b.close();process.exit(nF?1:0)})();
