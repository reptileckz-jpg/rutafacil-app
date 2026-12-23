/* 68 · Cuadre Mes no cuenta sueldos de antes de borrar los datos de prueba ni de antes del arranque */
const {chromium}=require('playwright');let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
(async()=>{const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:412,height:900}})).newPage();p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
await p.addInitScript(()=>{window.__pnTest=1;window.__hora93=9;window.__vac62No=1});await p.goto('file:///mnt/user-data/outputs/platanos-primera-vez.html');await p.waitForTimeout(800);
let r=await p.evaluate(()=>{var U=S.setup;U.veh=[{n:'Camioneta Uno',pl:'AAA1',plEdo:'Baja California',comb:'Gasolina',img:0,odo:1000}];U.per=[{n:'Danu',puesto:'chofer',tel:'1'}];
 U.cli=[{n:'C1',a:'x',tel:'1',dias:[0,1,2,3,4,5,6],cred:0,vac:0,ch:'0'}];U.prov=[];S.precio.R=275;S.precio.M=20;suAplicar();_pin.modo=null;S.role='admin';
 var c=S.choferes.filter(x=>x.puesto==='chofer')[0];c.ing='2020-01-01';c.sz={tipo:'semana',monto:3300};
 var h=iso(TODAY),d0=iso(new Date(TODAY.getTime()-20*864e5)),b3=iso(new Date(TODAY.getTime()-3*864e5));
 S.borrado68=null;var a=cuadreRango121(d0,h);
 S.borrado68=b3;var bb=cuadreRango121(d0,h);
 return {a:[a.dias.length,a.suT],b:[bb.dias.length,bb.suT,bb.desde68===b3]}});
ok(r.a[0]===21,'sin fecha de inicio cuenta todos los días (como antes)',r);
ok(r.b[0]===4&&r.b[2]&&r.b[1]<r.a[1]&&r.a[1]>0,'después de borrar datos de prueba, el Mes empieza ese día (menos sueldos)',r);
r=await p.evaluate(()=>{S.borrado68=null;borrarPrueba();return S.borrado68===iso(TODAY)});
ok(r,'"Borrar datos de prueba" guarda la fecha',r);
r=await p.evaluate(()=>{S.role='rep';S.salida.ok=true;S.inv.reparto=10;S.tab.rep='entrega';var i=curStop(),c=cl(S.stops[i].c);c.vac=2;resetDraft(c);S.d.R=4;S.d.V=4;S.d._vAuto=true;window.__vac62No=0;render();S.d.R=0;render();var v=S.d.V,bt=(document.getElementById('vok62')||{}).textContent;window.__vac62No=1;S.role='admin';return [v,bt]});
ok(r[0]===2&&/me dio 2/.test(r[1]),'68b · sin dejarle cajas y debiendo 2, la propuesta de vacías baja a 2 (no 4)',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
