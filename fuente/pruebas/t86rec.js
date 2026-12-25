/* 86 · recibo del chofer: trae lo que quedó debiendo la semana pasada y no enseña renglones en $0 */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,400):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='rep';var ch=S.choferes.filter(x=>x.puesto==='chofer')[0].id;S.chofHoy=ch;var hoy=iso(TODAY),ant=addD121(hoy,-7);
 S.pagosSueldo=(S.pagosSueldo||[]).filter(x=>x.ch!==ch);S.pagosSueldo.push({ch:ch,f:ant,m:0,n:'Semana'});S.pagosSueldo.push({ch:ch,f:hoy,m:0,n:'Semana'});
 S.faltantes=(S.faltantes||[]).filter(x=>x.ch!==ch);S.faltantes.push({ch:ch,m:1189.82,fecha:ant,desc:true,pend:false,arrastre:true});S.faltantes.push({ch:ch,m:450,fecha:hoy,desc:true,pend:false,txt:'Fruta mala'});S.faltantes.push({ch:ch,m:0,fecha:hoy,desc:true,pend:false,txt:'Faltó 1 caja'});
 S.pagoVisto86=null;return pagoCard86().replace(/<[^>]+>/g,' ')});
ok(/1,189\.82 · Lo que quedaste debiendo la semana pasada/.test(r),'sale lo de la semana pasada',r);
ok(!/\$0 · Faltó/.test(r)&&/450 · Fruta mala/.test(r),'no sale el renglón en $0',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
