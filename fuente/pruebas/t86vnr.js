/* 86 · recepción: "se vendieron y la app no las guardó" no cobra al chofer ni cuenta merma */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';S.chofHoy=1;S.recep=null;S.cierre=Object.assign({},S.cierre,{sent:true,res:Object.assign({},S.cierre.res||{},{reg:3,regK:0,V:2})});
 S.modal={t:'Faltan',m:'x',b:[['Faltante','recfal',' data-m="chofer"'],['Merma','recfal',' data-m="merma"',' sec']]};render();
 var hay=!!document.querySelector('[data-act="recfal"][data-m="vendio86"]');
 var nf=S.faltantes.length,nm=S.mermas.length,inv=S.inv.maduras;recAplicar({R:1,M:0,V:2},'vendio86');
 return {hay,fal:S.faltantes.length-nf,mer:S.mermas.length-nm,inv:S.inv.maduras-inv,vn:(S.ventaNoReg86||[]).length}});
ok(r.hay,'sale la opción nueva',r);
ok(r.fal===0&&r.mer===0&&r.inv===1&&r.vn===1,'no cobra ni cuenta merma; la bodega queda con lo contado',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
