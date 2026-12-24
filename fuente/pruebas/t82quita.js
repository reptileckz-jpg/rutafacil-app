/* 82 · quitarle al chofer un cliente que no es el que está capturando no lo saca de la entrega ni borra lo capturado */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage({viewport:{width:412,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='rep';S.pinOk[pinKey()]=true;S.popVisto={admin:iso(TODAY),cont:iso(TODAY)};S.precio.conf=iso(TODAY);S.rutaDia80=hoy81();S.salida.ok=true;
 var A=S.cli[0].id,B=S.cli[1].id;S.stops=[{c:A},{c:B}];S.cur=1;S.tab.rep='entrega';render();if(S.d)S.d.R=3;var dR=S.d&&S.d.R;
 S.rq81=S.rq81||{};S.rq81[hoy81()]={k1:{ch:+S.chofHoy,op:'del',c:A,t:Date.now()}};toma81();render();
 return {tab:S.tab.rep,cur:S.stops[S.cur]&&S.stops[S.cur].c,B,dR,d:S.d&&S.d.R,stops:S.stops.map(s=>s.c),A}});
ok(r.tab==='entrega'&&r.cur===r.B,'sigue en la entrega del cliente que estaba capturando',r);
ok(r.d===r.dR,'lo capturado no se borra',r);
ok(r.stops.indexOf(r.A)<0,'el cliente quitado sí sale de su ruta',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
