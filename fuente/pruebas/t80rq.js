/* 80 · un cliente que se le quita a un chofer y se le regresa (con su celular cerrado) sigue en su ruta al abrir */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{var A=S.choferes.filter(z=>z.puesto==='chofer')[0].id;S.role='rep';S.chofHoy=A;S.pinOk[pinKey()]=true;S.popVisto={admin:iso(TODAY),cont:iso(TODAY)};S.precio.conf=iso(TODAY);var c=+S.stops[1].c;var t=Date.now();S.rq81={};S.rq81[hoy81()]={o1:{ch:A,op:'del',c:c,t:t-5000},o2:{ch:A,op:'add',c:c,t:t-1000}};S.av90=null;render();return {n:S.stops.filter(s=>+s.c===c).length,av:S.av90}});
ok(r.n===1&&!r.av,'quitado y regresado: el cliente sigue en su ruta y no sale "Te quitaron"',r);
r=await p.evaluate(()=>{var c=+S.stops[2].c,A=+S.chofHoy,t=Date.now();S.rq81[hoy81()].o3={ch:A,op:'add',c:c,t:t-3000};S.rq81[hoy81()].o4={ch:A,op:'del',c:c,t:t};render();return {n:S.stops.filter(s=>+s.c===c&&!s.done).length}});
ok(r.n===0,'si lo último fue quitarlo, sí se quita',r);
r=await p.evaluate(()=>{S.role='admin';var A=+S.chofHoy,c=+S.stops[0].c;S.rq81[hoy81()].o5={ch:A,op:'del',c:c,t:Date.now()};var T=[],_t=toast;toast=function(x){T.push(x);return _t.apply(this,arguments)};var x=toma81();toast=_t;return {x,hecho:!!S.rq81[hoy81()].o5.hecho,T:T.join('|')}});
ok(r.x===false&&!r.hecho,'el celular del dueño no toma los cambios que son para el chofer (y no le salen sus avisos)',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
