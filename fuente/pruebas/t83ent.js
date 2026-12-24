/* 83 · "Entendido" del aviso de clientes quitados no saca al chofer de su entrega */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage({viewport:{width:412,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='rep';S.pinOk[pinKey()]=true;S.popVisto={admin:iso(TODAY),cont:iso(TODAY)};S.precio.conf=iso(TODAY);S.rutaDia80=hoy81();S.salida.ok=true;
 var A=S.cli[0].id,B=S.cli[1].id;S.stops=[{c:A},{c:B}];S.cur=1;S.tab.rep='entrega';render();if(S.d)S.d.R=3;
 S.rq81=S.rq81||{};S.rq81[hoy81()]={k1:{ch:+S.chofHoy,op:'del',c:A,t:Date.now()}};toma81();render();return {av:!!S.av90,B}});
console.log('aviso',r.av);
if(r.av){await p.click('[data-act="av90x"]');await p.waitForTimeout(150)}
let s=await p.evaluate(()=>({tab:S.tab.rep,cur:S.stops[S.cur]&&S.stops[S.cur].c,d:S.d&&S.d.R}));
ok(s.tab==='entrega'&&s.cur===r.B&&s.d===3,'después de "Entendido" sigue en la entrega con lo capturado',s);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
