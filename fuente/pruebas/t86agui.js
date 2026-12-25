/* 86 · el aguinaldo del año pasado no se pierde el 1 de enero */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';var c=S.choferes.filter(x=>x.puesto==='chofer'&&sdLey118(x)>0)[0];var keep=TODAY;S.rutasHist=(S.rutasHist||[]).concat([{f:'2026-12-15',ch:c.id,log:[]}]);TODAY=new Date('2027-01-22T12:00:00');var an=ag36An(c),t=hoyTareas().filter(x=>/^ag36/.test(x.k)).map(x=>x.t);TODAY=keep;return {an,t}});
ok(r.an===2026&&r.t.some(x=>/aguinaldo 2026 que se debe/.test(x)),'en enero se muestra y se avisa el del año pasado',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
