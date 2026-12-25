/* 86 · la ruta del dueño se lee de su ruta guardada aunque chofHoy sea el dueño en modo administrador */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';S.arOn=false;S.atr93=null;S.chofHoy=ADM85;S.cierre={};S.salida={ok:false};S.rutaDia80='2026-01-01';var hoy=iso(TODAY);S.chSt=S.chSt||{};
 S.chSt[ADM85]={rutaDia80:hoy,salida:{ok:true},cierre:{sent:true,res:{efectivo:560,total:560}},log:[{c:S.cli[0].id,R:2,M:0,total:560,pago:560,abono:0}],stops:[],cierreReg:null};S.arSt=S.chSt[ADM85];
 var ci=nbRGet(ADM85,'cierre');var L=cierresHoy();var mine=L.filter(x=>+(x.id!=null?x.id:x.ch)===+ADM85);return {sent:!!(ci&&ci.sent),n:L.length,mine:mine.length,keys:L[0]?Object.keys(L[0]).slice(0,6):[]}});
ok(r.sent,'se lee el cierre mandado del dueño',r);ok(r.mine===1,'sale en los cierres de hoy para recibirlo',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
