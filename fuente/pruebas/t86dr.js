/* 86 · entrega a medias: al volver ofrece seguir */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='rep';S.salida.ok=true;var i=curStop();S.cur=i;var c=cl(S.stops[i].c);resetDraft(c);S.d.R=7;S.tab.rep='entrega';render();dr86Guarda();
 var x=JSON.parse(localStorage.getItem(DR86));x.t=0;localStorage.setItem(DR86,JSON.stringify(x));resetDraft(c);S.d.R=3;render();var hay=!!document.getElementById('dr86');
 document.querySelector('[data-act="dr86si"]').click();return {hay,R:S.d.R,fuera:!document.getElementById('dr86')}});
ok(r.hay&&r.R===7&&r.fuera,'ofrece seguir y regresa lo escrito',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
