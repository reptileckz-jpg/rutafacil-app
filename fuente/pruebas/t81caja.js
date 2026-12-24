/* 81 · la caja no pierde un cierre recibido cuando la ruta viva del mismo día llega vacía */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{var ay=iso(new Date(TODAY.getTime()-864e5)),otro=S.choferes.filter(c=>c.puesto==='chofer'&&+c.id!==+S.chofHoy)[0];S.chSt=S.chSt||{};S.cierresPrev=[];
 S.rutasHist=(S.rutasHist||[]).filter(e=>!(e&&+e.ch===+otro.id));
 S.rutasHist.push({ch:+otro.id,f:ay,log:[{c:1,total:1000}],cierreReg82:{rec:1000}});
 delete S.chSt[otro.id];var a=cierresCaja();
 S.chSt[otro.id]={chofHoy:+otro.id,rutaDia80:ay,log:[],cierreReg:null,stops:[{c:1}]};var b2=cierresCaja();
 S.chSt[otro.id]={chofHoy:+otro.id,rutaDia80:ay,log:[{c:1,total:1000}],cierreReg:{rec:1000}};var c2=cierresCaja();
 return {a,b:b2,c:c2}});
ok(r.b===r.a,'una ruta viva vacía del mismo día ya no tapa el cierre recibido',r);
ok(r.c===r.a,'si la ruta viva sí está recibida, se cuenta una sola vez',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
