/* 65 · restaurar un respaldo de ayer: ayer queda con sus ventas; la ruta de hoy del chofer se conserva; queda huella */
const {chromium}=require('playwright');let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
(async()=>{const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:412,height:900}})).newPage();p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
await p.addInitScript(()=>{window.__pnTest=1;window.__hora93=9;window.__vac62No=1});await p.goto('file:///mnt/user-data/outputs/platanos-primera-vez.html');await p.waitForTimeout(800);
let r=await p.evaluate(()=>{var U=S.setup;U.veh=[{n:'Camioneta Uno',pl:'AAA1',plEdo:'Baja California',comb:'Gasolina',img:0,odo:1000}];U.per=[{n:'Danu',puesto:'chofer',tel:'1'}];
 U.cli=[{n:'C1',a:'x',tel:'1',dias:[0,1,2,3,4,5,6],cred:0,vac:0,ch:'0'}];U.prov=[];S.precio.R=275;S.precio.M=20;suAplicar();_pin.modo=null;S.role='admin';
 var D=+S.chofHoy,hoy=iso(TODAY),ay=iso(new Date(TODAY.getTime()-864e5));
 /* respaldo de ayer: la ruta de ayer con 2 ventas y su cierre recibido */
 S.rutaDia80=ay;S.salida.ok=true;S.log=[{c:S.cli[0].id,R:2,total:520,id:'a1'},{c:S.cli[0].id,R:1,total:260,id:'a2'}];S.cierre.sent=true;S.cierre.res={efectivo:780};S.cierreReg={rec:780,f:null};S.diaNube=ay;
 S.inv.maduras=20;var resp={app:'Ruta Fácil',fecha:ay+'T20:00:00',datos:JSON.parse(JSON.stringify(S))};
 /* hoy: el chofer ya salió y vendió */
 var n=chNuevo(D);arLoad(n);S.rutaDia80=hoy;S.salida.ok=true;S.salida.R=6;S.salida.M=0;S.log=[{c:S.cli[0].id,R:2,total:520,id:'h1'}];S.diaNube=hoy;
 var er=rest65EnRuta();rest65Aplica(resp);
 var H=(S.rutasHist||[]).filter(h=>+h.ch===D&&h.f===ay)[0];
 return {er:er,root:{dia:S.rutaDia80,ok:S.salida.ok,log:S.log.length,R:S.salida.R},ay:H?[H.log.length,!!H.res]:null,inv:S.inv.maduras,hist:S.hist.some(x=>/Restauró el respaldo/.test(x.x)),dn:S.diaNube===hoy}});
ok(r.er.length===1,'antes de restaurar avisa quién está en ruta',r);
ok(r.root.dia&&r.root.ok&&r.root.log===1&&r.root.R===6,'la ruta de hoy del chofer se conserva (salida y su venta)',r);
ok(r.ay&&r.ay[0]===2&&r.ay[1],'ayer queda guardado con sus 2 ventas y su cierre',r);
ok(r.inv===14,'lo que el chofer cargó hoy (6) sale de la bodega del respaldo (20 → 14)',r);
ok(r.hist&&r.dn,'queda la línea "Restauró el respaldo" en el historial',r);
r=await p.evaluate(()=>{var hoy=iso(TODAY);var resp={app:'Ruta Fácil',fecha:hoy+'T08:00:00',datos:JSON.parse(JSON.stringify(S))};S.gastos.push({t:'Caseta',m:100});rest65Aplica(resp);return {g:S.gastos.filter(g=>g.t==='Caseta').length}});
ok(r.g===0,'restaurar el respaldo de hoy: quita lo de después (como antes)',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
