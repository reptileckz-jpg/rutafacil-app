/* 77 · el tiempo en ruta del cierre ya no sale negativo */
const {chromium}=require('playwright');let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
(async()=>{const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:412,height:900}})).newPage();p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{window.__pnTest=1;window.__hora93=9});await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(800);
let r=await p.evaluate(()=>{S.stops=[{c:S.cli[0].id,lleg:400,sal:410,done:true},{c:S.cli[1].id,lleg:430,sal:445,done:true}];var m=document.querySelector('main');m.insertAdjacentHTML('beforeend','<div class="row" id="x77"><span>Tiempo en ruta</span><b>-2:0-3 h · promedio 9 min por cliente</b></div><div class="row" id="y77"><span>Tiempo en ruta</span><b>2:15 h · promedio 9 min por cliente</b></div>');t77Arregla();return [document.getElementById('x77').lastElementChild.textContent,document.getElementById('y77').lastElementChild.textContent]});
ok(/^45 min \(del primer al último cliente\) · promedio/.test(r[0])&&r[1]==='2:15 h · promedio 9 min por cliente','tiempo negativo → 45 min del primer al último cliente; el normal no cambia',r);
r=await p.evaluate(()=>{var c=S.choferes.filter(x=>x.puesto==='chofer')[0];var t=sz9Txt({c:c,atras:false,k:{br:1500,ad:1000,fa:500,pagar:0,resto:0,ini:'2026-10-24',fin:'2026-10-31'}});return t});
ok(/\$0 \(semana \$1,500 − adelantos \$1,000 − faltantes \$500\)/.test(r),'"toca pagarle $0" explica la semana y los descuentos',r);
r=await p.evaluate(()=>{var k=S.rcv;var rd=rcDebe;rcDebe=function(){var d=rd.apply(this,arguments);d.efe=-1460;return d};S.rcv={p:3,E:'-1460'};var h='';try{h=rcHTML()}catch(e){h='ERR '+e.message}rcDebe=rd;S.rcv=k;return h.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ')});
ok(!/Recibiste [−-]?\$-?1,460/.test(r)&&/Dale \$1,460 de la caja/.test(r),'"Recibiste −$1,460" → "No recibiste dinero … Dale $1,460 de la caja"',r.slice(0,300));
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
