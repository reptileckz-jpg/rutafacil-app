/* 86 · pagar la semana pregunta por los días sin ruta */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';S.encOn=false;var c=S.choferes.filter(c=>c.puesto==='chofer')[0];c.sz={tipo:'semana',monto:1200};c.faltas118=[];c.vac118=[];S.rutasHist=[];var P=periodo118(c);var L=sinRuta86(c,P.ini,P.hasta);
 var bt=document.createElement('button');bt.dataset.act='pagarsz';bt.dataset.id=c.id;document.body.appendChild(bt);try{bt.click()}catch(e){}bt.remove();return {n:L.length,f:c.faltas118.length}});
ok(r.n>0&&r.f===r.n,'sin rutas: pregunta y marca las faltas',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
