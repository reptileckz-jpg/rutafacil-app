/* 52 · negocio nuevo: vehículos de la configuración salen a ruta, el primer chofer tiene su ruta, precio 260/18 no se borra, el chofer no entra a la configuración */
const {chromium}=require('playwright');let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
(async()=>{const b=await chromium.launch();const errs=[];
async function nueva(){const p=await (await b.newContext({viewport:{width:390,height:844}})).newPage();p.on('pageerror',e=>errs.push(String(e)));await p.addInitScript(()=>{window.__pnTest=1});
 await p.goto('file:///mnt/user-data/outputs/platanos-primera-vez.html');await p.waitForTimeout(800);return p}
let p=await nueva();
let r=await p.evaluate(()=>{S.limp=0;limpia80(S);var pr0=S.setup.pr52;S.precio.R=260;S.precio.M=18;S.precio.conf='';limpia80(S);limpia80(S);return {pr0,R:S.precio.R,M:S.precio.M}});
ok(r.pr0&&r.R===260&&r.M===18,'precio 260/18 durante la configuración ya no regresa a $0',r);
r=await p.evaluate(()=>{window.__pnTest=0;S.role='rep';var h=setupHTML();var ad=(S.role='admin',setupHTML());window.__pnTest=1;return {rep:/está terminando de configurar/.test(h)&&!/data-act="su/.test(h),adm:/Paso 1 de 8/.test(ad)}});
ok(r.rep&&r.adm,'el chofer ve "el administrador está terminando" (sin botones); el administrador ve la configuración',r);
r=await p.evaluate(()=>{S.role='rep';var p0=S.setup.p;var b=document.createElement('button');b.dataset.act='supaso';b.dataset.v='3';document.body.appendChild(b);b.click();b.remove();var p1=S.setup.p;S.role='admin';return {p0,p1}});
ok(r.p0===r.p1,'el chofer no puede mover la configuración',r);
r=await p.evaluate(()=>{var U=S.setup;U.veh=[{n:'Camión A',pl:'A1',plEdo:'Veracruz',comb:'Diésel',img:3,odo:1000},{n:'Camión B',pl:'B2',plEdo:'Veracruz',comb:'Diésel',img:1,odo:5000}];U.per=[{n:'Danu',puesto:'chofer',tel:'1'},{n:'Beto',puesto:'chofer',tel:'2'}];
 U.cli=[{n:'C1',a:'x',tel:'1',dias:[0,1,2,3,4,5,6],cred:0,vac:0,ch:'0'},{n:'C2',a:'y',tel:'2',dias:[0,1,2,3,4,5,6],cred:0,vac:0,ch:'0'},{n:'C3',a:'z',tel:'3',dias:[0,1,2,3,4,5,6],cred:0,vac:0,ch:'1'}];U.prov=[];S.precio.R=260;S.precio.M=18;S.role='admin';suAplicar();render();
 var ch=S.chofHoy;return {veh:S.veh.map(v=>[v.n,!!v.noRuta,v.motor||'',v.viajesMes||0]),libres:vehLibres(ch).length,stops:(S.stops||[]).map(s=>cl(s.c).n),lista:lista81(ch,hoy81()).L.length,fall:FALLO77.n}});
ok(r.veh.every(v=>!v[1]&&!v[2]&&!v[3])&&r.libres===2,'los camiones de la configuración sí salen a ruta (sin datos del tráiler de ejemplo)',r);
ok(r.stops.join()==='C1,C2'&&r.lista===2,'el primer chofer amanece con sus clientes de hoy',r);
r=await p.evaluate(()=>{S.veh.forEach(v=>v.noRuta=true);S.stops=[];S.role='rep';render();S.role='admin';return {libres:vehLibres(S.chofHoy).length,h:S.hist.slice(-1)[0].x,stops:S.stops.length}});
ok(r.libres===2&&/Ningún vehículo podía salir/.test(r.h),'negocio ya hecho con todos los vehículos marcados: se les quita la marca (con historial)',r);
ok(r.stops===2,'negocio ya hecho con la ruta de hoy vacía y sin salir: se le arma',r);
r=await p.evaluate(()=>{S.salida.ok=true;S.stops=[];render();return S.stops.length});ok(r===0,'si ya salió, no se toca su ruta',r);
r=await p.evaluate(()=>FALLO77.n);ok(r===0,'sin fallas al dibujar',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
