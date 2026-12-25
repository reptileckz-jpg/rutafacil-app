/* 86 · pasarse del límite: pedir permiso y con permiso sí deja */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='rep';var i=S.stops.findIndex(s=>!s.done&&cl(s.c)&&!credBloq(cl(s.c))&&!cl(s.c).rapida);S.cur=i;var c=cl(S.stops[i].c);c.lim=100;c.cred=0;S.d={R:2,M:0,V:0,mode:'parte',pago:'0',abono:'',con:'',may:false,reg:1};var a=entregaCalc().sobreLim;S.permOk=S.permOk||{};S.permOk[c.id]=iso(TODAY);var b=entregaCalc().sobreLim;delete S.permOk[c.id];return {a,b}});
ok(r.a===true&&r.b===false,'con permiso de hoy ya no frena el límite',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
