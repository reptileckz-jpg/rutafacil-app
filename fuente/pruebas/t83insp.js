/* 83 · inspección saltada no dice "Todo está bien" */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='rep';S.inspVer=false;S.inspR={dia:iso(TODAY),veh:String(S.vehHoy),tipo:inspTipoRep(),r:{},ok:true,skip:true};var h=inspRepHTML()||'';S.inspR={dia:iso(TODAY),veh:String(S.vehHoy),tipo:inspTipoRep(),r:{},ok:true};var g=inspRepHTML()||'';return {h:h.replace(/<[^>]+>/g,' '),g:g.replace(/<[^>]+>/g,' ')}});
ok(!/Todo está bien/.test(r.h)&&/saltada/i.test(r.h),'saltada: no dice "Todo está bien"',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
