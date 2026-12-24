/* 81 · el simulador de vehículos se cierra con la × */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';S.pinOk[pinKey()]=true;S.popVisto={admin:iso(TODAY),cont:iso(TODAY)};S.precio.conf=iso(TODAY);S.modal=null;S.tab.admin='vehiculos';render();var o=document.querySelector('[data-act="simopen"]');if(!o)return {o:false};o.click();var abierto=!!S.sim;var x=document.querySelector('[data-act="simx"]');if(!x)return {abierto,x:false};x.click();return {abierto,cerro:!S.sim}});
ok(r.abierto&&r.cerro,'abre y la × lo cierra',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
