/* 86 · al cambiar de día no se pierde una ruta con cierre mandado */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';var ay=addD121(iso(TODAY),-1);S.chSt=S.chSt||{};S.chSt[ADM85]={rutaDia80:ay,salida:{ok:true},cierre:{sent:true,res:{efectivo:280}},log:[{c:S.cli[0].id,R:1,total:280,pago:280}],stops:[]};S.arSt=S.chSt[ADM85];
 /* simula que el cambio de día lo vacía sin archivar */
 S.rutasHist=S.rutasHist||[];var antes=S.rutasHist.filter(e=>+e.ch===+ADM85&&e.f===ay).length;
 var _o=cambioDeDia;try{cambioDeDia(ay)}catch(e){}
 S.chSt[ADM85]={rutaDia80:iso(TODAY),log:[],stops:[]};
 var L=S.rutasHist.filter(e=>+e.ch===+ADM85&&e.f===ay);return {antes,n:L.length,env:L[0]&&L[0].enviado,log:L[0]&&L[0].log.length}});
ok(r.n===1&&r.env&&r.log===1,'la ruta de ayer del dueño queda en el historial, una sola vez, con su venta',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
