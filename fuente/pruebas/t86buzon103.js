/* 103 · Optimización mayor del render: caché por render, coalescencia de ráfaga,
   compuerta de guardado/nube (nada se queda sin guardar). Sin cambiar totales. */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{
  const S1={cli:[{cred:148,vac:1}],log:[{total:450,pago:450,abono:0,R:1,M:0}],cargas:[],gastos:[],
    cobros:[],faltantes:[{m:365.44,pend:true}],pagosSueldo:[],adelantos:[],mermas:[],cajasMov:[],
    corrs:[],bonos:[],recs:[],provPag:[],cambios:[],inv:{verdes:61,maduras:0,vacias:143,reparto:8},
    precio:{R:450,M:300},cierre:{sent:false},salida:{ok:true},hist:[1]};
  const h1=B103.huella103(S1);
  const S2=JSON.parse(JSON.stringify(S1));S2.cli[0].cred=149;
  const filas=[{ab:10}];const copia=B103.clon103(filas);copia[0].ab+=5;
  return {estable:h1===B103.huella103(JSON.parse(JSON.stringify(S1))),
    cambiaMonto:h1!==B103.huella103(S2),clonOk:filas[0].ab===10,
    salta:B103.saltaGuarda103(false,1000,5000),noSaltaSucio:!B103.saltaGuarda103(true,1000,5000),
    stats:!!B103.stats};
});
ok(r.estable&&r.cambiaMonto,'huella estable y sensible a monto',r);
ok(r.clonOk,'clon anti doble suma');
ok(r.salta&&r.noSaltaSucio,'compuerta de guardado');
ok(r.stats,'B103.stats presente');
/* (unión) con las mejoras prendidas: un toque con aviso dibuja una vez y se ve; lo que llega sin toques se guarda de todos modos */
r=await p.evaluate(async()=>{window.__b103si=1;S.role='admin';S.pinOk[pinKey()]=true;S.tutVisto={admin:true,rep:true};S.tab.admin='clientes';render();
  const s0=Object.assign({},B103.stats);toast('Aviso 103');const antes=S.toast;await new Promise(r=>setTimeout(r,60));const a=document.body.innerText.includes('Aviso 103');
  const s1=Object.assign({},B103.stats);S.tab.admin='bodega';toast('Otro 103');render();const ya=document.body.innerText.includes('Otro 103');await new Promise(r=>setTimeout(r,60));const s2=Object.assign({},B103.stats);
  return {a,antes,r1:s1.renders-s0.renders,ya,r2:s2.renders-s1.renders,f:s2.flushes-s1.flushes}});
ok(r.a&&r.r1===1,'el aviso solo se dibuja una vez y se ve',r);ok(r.ya&&r.r2===1&&r.f===0,'aviso + dibujo del botón = un solo dibujo',r);
ok(errs.length===0,'sin errores de página',errs);
console.log(nOK+' OK · '+nF+' FAIL');await b.close();process.exit(nF?1:0)})();
