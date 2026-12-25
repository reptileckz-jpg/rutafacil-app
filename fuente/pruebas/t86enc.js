/* 86 · el día que fue encargado no cuenta como falta */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{var c=S.choferes.filter(z=>z.puesto==='chofer')[0];var ini=addD118(iso(TODAY),-6),fin=iso(TODAY);S.rutasHist=[];var a=sinRuta86(c,ini,fin).length;S.enc={ch:c.id,desde:ini,hasta:addD118(ini,2)};render();S.enc=null;var b2=sinRuta86(c,ini,fin).length;return {a,b:b2,h:S.encHist86}});
ok(r.a>0&&r.b<r.a,'los días de encargado ya no se preguntan',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
