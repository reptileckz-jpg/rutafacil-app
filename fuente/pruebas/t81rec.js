/* 81 · clientes asignados hoy al chofer en Rutas que no están en su ruta se recuperan; "lo lleva" dice el otro chofer */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{var A=S.choferes.filter(z=>z.puesto==='chofer')[0].id;S.role='rep';S.chofHoy=A;S.pinOk[pinKey()]=true;S.popVisto={admin:iso(TODAY),cont:iso(TODAY)};S.precio.conf=iso(TODAY);S.rutaDia80=hoy81();
var en=S.stops.map(s=>+s.c);var fuera=S.cli.filter(c=>!c.oculto&&en.indexOf(c.id)<0).slice(0,2).map(c=>c.id);fuera.forEach(c=>ovPon81(hoy81(),c,A));var n0=S.stops.length;toma81();return {fuera,n:S.stops.length-n0,tiene:fuera.every(c=>S.stops.some(s=>+s.c===c))}});
ok(r.n===2&&r.tiene,'los 2 clientes que Rutas le dio y no tenía vuelven a su ruta',r);
r=await p.evaluate(()=>{var n0=S.stops.length;toma81();return S.stops.length-n0});
ok(r===0,'no se repiten',r);
r=await p.evaluate(()=>{var A=+S.chofHoy,B=S.choferes.filter(z=>z.puesto==='chofer'&&z.id!==A)[0].id,c=+S.stops[0].c;S.rq81={};S.rq81[hoy81()]={a:{ch:A,op:'del',c:c,t:Date.now()-10},b:{ch:B,op:'add',c:c,t:Date.now()}};return {q:quien90(c),B:chofN(B)}});
ok(r.q==='lo lleva '+r.B,'"lo lleva" dice el chofer que lo recibe',r);
r=await p.evaluate(()=>{S.rq81={};var c=+S.stops[0].c;var o=ovDe81;ovDe81=function(){return +S.chofHoy};var q=quien90(c);ovDe81=o;return q});
ok(r==='lo lleva otro chofer','si no lo sabe, no dice su propio nombre',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
