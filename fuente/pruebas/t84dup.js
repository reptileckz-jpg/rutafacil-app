/* 84 · proveedor o cliente duplicado por mayúsculas o acentos */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{var k=Object.keys(S.provDir)[0];var c=S.cli[0].n;return [WZ.prov.pasos[0].ok({n:k.toUpperCase()+' '}),WZ.prov.pasos[0].ok({n:'Nuevo Prov'}),WZ.cli.pasos[0].ok({n:c.toLowerCase().replace('a','á')}),WZ.cliCh.pasos[0].ok({n:'Zeta'})]});
ok(!!r[0]&&!r[1],'proveedor repetido con mayúsculas no pasa; uno nuevo sí',r);
ok(!!r[2]&&!r[3],'cliente repetido con acento no pasa; uno nuevo sí',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
