/* 86 · finiquito con más de una semana debida */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';var c=S.choferes.filter(c=>c.puesto==='chofer')[0];c.sz={tipo:'semana',monto:1500};c.ing='2026-01-01';
 var hoy=iso(TODAY),pag=addD118(hoy,-13),baja=addD118(hoy,-1);c.pagoHasta118=pag;c.baja118=baja;c.finiq118=null;S.adelantos=[];S.faltantes=[];S.bonos=[];
 var P=periodo118(c),D=dias118(c,P.ini,P.fin),F=finiq118(c);return {P,prog:D.prog,sem:F.sem,esp:r2(D.prog*1500/6)}});
ok(r.P.fin===r.P.hasta&&r.prog>=10,'el periodo llega hasta la baja (más de una semana)',r);ok(Math.abs(r.sem-r.esp)<1,'el finiquito cuenta todos los días debidos',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
