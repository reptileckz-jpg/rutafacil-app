/* 93 · auditoría total: avisos agrupados hoy primero, venta j93 recuperada sin duplicar,
   gasolina lleno→lleno, desgaste con km reales, foto negra de gasolina, copiloto no tapa cierre,
   ticket sin descuento falso, corrección dice cuánto baja, taras 222/268 */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);

let r=await p.evaluate(()=>{
  var hoy=fCorta91(iso(TODAY));
  var av=['URGENTE: gasto sin ticket de $350 (lun 23 ago)','URGENTE: gasto sin ticket de $200 (lun 23 ago)',
    'URGENTE: foto negra hoy ('+hoy+')','URGENTE: foto negra hoy ('+hoy+')'];
  var g=agruparAvisos93(av,hoy);
  return{g:g.map(function(o){return o.x+' ×'+o.n}),html:(S.role='rep',avisosHTML(av).indexOf('×2 veces')>-1)};
});
ok(r.g.length===2&&/foto negra/.test(r.g[0])&&r.html,'avisos agrupados, hoy primero',r);

r=await p.evaluate(()=>{
  S.role='rep';var ch=(S.choferes.filter(function(c){return c.puesto==='chofer'})[0]||{}).id;S.chofHoy=ch;
  var cli=S.cli[0].id;
  S.log=[{id:'v93a',c:cli,R:1,M:0,total:450,pago:450,abono:0}];S.stops=[{c:cli,done:true}];J93.sig='';nota93Escribe();
  S.log.push({id:'v93b',c:cli,R:2,M:0,total:900,pago:0,abono:0});nota93Escribe();
  S.log=[{id:'v93a',c:cli,R:1,M:0,total:450,pago:450,abono:0}];
  J93.ya=false;var rec=nota93Lee(),n=S.log.length;
  J93.ya=false;var rec2=nota93Lee();
  return{rec:rec,n:n,rec2:rec2,n2:S.log.length};
});
ok(r.rec&&r.n===2&&!r.rec2&&r.n2===2,'venta perdida j93 se recupera una vez, sin duplicar',r);

r=await p.evaluate(()=>{
  var recs=[{odo93:100000,lleno93:true,litros:50},{odo93:100350,lleno93:false,litros:40},{odo93:100700,lleno93:true,litros:30}];
  var rl=rendLleno93(recs),vh=S.veh[0];vh.rec93=recs;
  S.salida=S.salida||{};S.salida.ok=true;S.cierre.sent=false;S.copiloto='';S.tab.rep='cierre';var mjC=mjActivo();S.tab.rep='ruta';var mjR=mjActivo();
  return{rl:rl,rend:rendInfo(vh).rend,mjC:mjC,mjR:mjR,
    tipo:precioTipo135({R:1,may:true,diaR:S.precio.R},'R',S.precio.R).t,
    delta:deltaCorr93({R:2,M:0,pago:0},{R:1,M:0,pago:0},450,18)};
});
ok(r.rl.rend===10&&r.rend===10,'rendimiento lleno→lleno 10.00 km/L',r.rl);
ok(r.mjC===false&&r.mjR===true,'copiloto/manejo no tapa el cierre');
ok(r.tipo==='dia','sin descuento falso en ticket');
ok(r.delta.baja===450,'corrección dice cuánto baja ($450)',r.delta);

r=await p.evaluate(()=>{
  S.role='admin';S.encOn=false;
  var rec=null,err='';
  try{rec={cuadra:typeof reconcilia93==='undefined'}}catch(e){err=String(e&&e.message||e)}
  var t=null;try{t=desgloseTaras93()}catch(e){err+=' taras:'+(e&&e.message||e)}
  return{rec:rec,t:t,err:err};
});
ok(r.rec&&r.rec.cuadra,'ya no hace falta explicar la diferencia: es una sola cuenta (t86buzon108)',r.rec||r.err);
ok(r.t&&r.t.sumaPartes===r.t.total,'desglose de taras suma el total por lugares',r.t);

ok(!errs.length,'sin errores de página',errs.slice(0,3));
console.log('\n'+nOK+' OK · '+nF+' FAIL');
await b.close();process.exit(nF?1:0)})();
