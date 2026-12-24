/* 85 · no se le presta a un dado de baja; aviso de sueldos atrasados */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';S.encOn=false;var c=S.choferes.filter(x=>x.puesto==='chofer'&&x.sz&&x.sz.tipo!=='ninguno')[0];var c2=S.choferes.filter(x=>x.puesto==='chofer')[1]||c;
 c2.baja118=iso(new Date(TODAY.getTime()-864e5));var m=WZ.prest39.pasos[0].ok({ch:c2.id,m:'100'});delete c2.baja118;
 c.pagoHasta118=iso(new Date(TODAY.getTime()-20*864e5));S.sz85=null;S.avPrecio=[];render();return {m,av:S.avPrecio.filter(a=>/de sueldo a/.test(a))}});
ok(/dado de baja/.test(r.m),'no deja prestarle a un dado de baja',r);ok(r.av.length>=1,'sale el aviso de sueldo atrasado',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
