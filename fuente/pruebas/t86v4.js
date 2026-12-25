/* 86 · bloque 96: la reparación no reabre cierres viejos; encargado "ya no está" va a aprobar; aviso de salida con kilos; Estadísticas resumidas */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';S.atr93=null;S.encOn=false;var ch=S.choferes.filter(c=>c.puesto==='chofer')[0].id,f=addD121(iso(TODAY),-80),k=ch+'|'+f;
 S.rutasHist=S.rutasHist||[];S.rutasHist.push({f:f,ch:ch,arr122:1,rec:0,id:'arrx'});
 S.atras93=S.atras93||{};S.atras93[k]={id:ch,f:f,ef:280,env:true,hecho:1,rec:{f:f,h:'07:10'},pack:{log:[{id:'q1',c:S.cli[0].id,R:1,total:280,pago:280}]}};rec54()[k]={rec:{f:f,h:'07:10'},cp:null,dia56:1};
 S.rep86e=null;S.rep86f=iso(TODAY);render();var a=!!S.atras93[k].hecho;
 /* uno que la 1.0.122 ya había reabierto por error */
 S.atras93[k].hecho=0;S.atras93[k].mal86={f:f,h:'07:10'};delete S.atras93[k].rec;S.rep86f=null;render();
 return {noReabre:a,regresa:!!S.atras93[k].hecho,hist:S.hist.some(h=>/Se regresó a recibido/.test(h.x))}});
ok(r.noReabre,'no reabre un cierre viejo de un día resumido',r);ok(r.regresa&&r.hist,'el que reabrió por error vuelve a recibido',r);
r=await p.evaluate(()=>{S.role='admin';S.encOn=true;S.madL=[{p:'M',q:10,dia:addD121(iso(TODAY),-9)}];S.inv.kgMaduro=Math.max(10,num(S.inv.kgMaduro));var kg0=S.inv.kgMaduro,n0=(S.tiradas||[]).length;
 S.lt53={k:0,paso:2,op:'noesta',sub:'nose',q:10,kg:'',pr:''};var m=lt53Aplica();S.encOn=false;
 return {m,kg:r2(S.inv.kgMaduro-kg0),pend:(S.tiradas||[]).length-n0,av:S.avPrecio.some(a=>/ya no están 10 kg/.test(a))}});
ok(r.kg===0&&r.pend===1&&r.av&&/aprobar/.test(r.m),'el encargado ya no descuenta fruta con "Ya no está": va a aprobar',r);
r=await p.evaluate(()=>{var x={gana:69.86,min:4,minG:5,cajas:5,kg:20};var y={gana:-10,min:4,minG:5,cajas:2};return {t1:perdTit86(x),t2:perdTit86(y),x:perdTxt86(x)}});
ok(/casi no deja/.test(r.t1)&&/pérdida/.test(r.t2)&&/20 kg/.test(r.x),'separa pérdida de poca ganancia y menciona los kilos',r);
r=await p.evaluate(()=>{var d=addD121(iso(TODAY),-200);S.gastos.push({t:'Abono a capital de vehículo',m:305000,f:d});var h={d:d,gm:308300,gt:309000,go:700};var ok1=cap86Fila(d,h);var g1=h.gm;cap86Fila(d,h);return {ok1,gm:h.gm,gt:h.gt,g1}});
ok(r.gm===3300&&r.gt===4000&&r.g1===3300,'la fila resumida pierde el abono a capital una sola vez',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
