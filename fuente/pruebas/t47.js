/* 47 · "Salir a repartir": el administrador escoge sus clientes en pasos seguidos y entra directo a su ruta */
const {chromium}=require('playwright');let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,350):''))};
(async()=>{const b=await chromium.launch();const errs=[];
async function nueva(){const p=await (await b.newContext({viewport:{width:390,height:844}})).newPage();p.on('pageerror',e=>errs.push(String(e)));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
 await p.goto('file:///mnt/user-data/outputs/platanos-primera-vez.html');await p.waitForTimeout(900);
 await p.evaluate(()=>{var U=S.setup;U.veh=[{n:'NP300',pl:'A1',plEdo:'Baja California',comb:'Gasolina',img:0,odo:1000},{n:'Tornado',pl:'B2',plEdo:'Baja California',comb:'Gasolina',img:0,odo:5000}];U.per=[{n:'Danu',puesto:'chofer',tel:'1'},{n:'Beto',puesto:'chofer',tel:'2'}];
  U.cli=[{n:'C1',a:'x',tel:'1',dias:[0,1,2,3,4,5,6],cred:0,vac:0,ch:'0'},{n:'C2',a:'y',tel:'2',dias:[0,1,2,3,4,5,6],cred:0,vac:0,ch:'0'},{n:'C3',a:'z',tel:'3',dias:[0,1,2,3,4,5,6],cred:0,vac:0,ch:'0'}];U.prov=[];S.precio.R=300;S.precio.M=20;suAplicar();S.chSt={};S.chofHoy=null;
  S.tutVisto={admin:true,rep:true};S.popVisto={admin:iso(TODAY)};S.role='admin';S.pinOk[pinKey()]=true;S.tab.admin='inicio';S.precio.conf=iso(TODAY);render()});await p.waitForTimeout(300);return p}
const tocar=(p,sel)=>p.evaluate(s=>{var b=[...document.querySelectorAll(s)].filter(x=>x.offsetParent)[0];if(b)b.click();return !!b},sel);
const op=(p,txt)=>p.evaluate(t=>{var b=[...document.querySelectorAll('#wzov [data-act="wzop"]')].filter(x=>x.textContent.indexOf(t)>-1)[0];if(b)b.click();return b?b.textContent:null},txt);
/* 1 · los de un chofer que faltó */
let p=await nueva();if(process.argv[2]){await p.evaluate(()=>{var m=document.querySelector('main [data-x="adm85"]');m&&m.scrollIntoView()});await p.screenshot({path:process.argv[2]+'/r47a.png'})}
let r=await p.evaluate(()=>{var c=document.querySelector('main [data-x="adm85"]');return {hay:!!c,btn:c&&(c.querySelector('[data-act="rep47"]')||{}).textContent,danu:lista81(S.choferes.find(c=>c.n==='Danu').id,hoy81()).L.length}});
ok(r.hay&&/Salir a repartir/.test(r.btn||''),'Inicio: "¿Repartes hoy?" trae el botón "🚚 Salir a repartir"',r);
await tocar(p,'main [data-act="rep47"]');await p.waitForTimeout(200);
r=await p.evaluate(()=>({wz:S.wz&&S.wz.k,ops:[...document.querySelectorAll('#wzov [data-act="wzop"]')].map(x=>x.textContent)}));
if(process.argv[2])await p.screenshot({path:process.argv[2]+'/r47b.png'});ok(r.wz==='rep47'&&r.ops.some(x=>/chofer que faltó/.test(x)),'abre los pasos: ¿Qué clientes llevas?',r);
await op(p,'chofer que faltó');await p.waitForTimeout(150);
r=await op(p,'Danu');await p.waitForTimeout(150);ok(/Danu · \d+ cliente/.test(r||''),'escoge el chofer (con cuántos clientes le faltan)',r);
r=await p.evaluate(()=>({q:document.querySelector('#wzov .q').textContent,t:document.querySelector('#wzov').innerText}));
if(process.argv[2])await p.screenshot({path:process.argv[2]+'/r47c.png'});ok(/Revisa/.test(r.q)&&/Llevas\s*3 clientes/.test(r.t)&&/C1/.test(r.t),'revisa: lleva los 3 clientes de Danu',r.t.slice(0,200));
await tocar(p,'#wzov [data-act="wzfin"]');await p.waitForTimeout(500);
r=await p.evaluate(()=>{var D=S.choferes.find(c=>c.n==='Danu').id;return {stops:(S.stops||[]).length,rep:admRep85(),mios:lista81(ADM85,hoy81()).L.map(x=>cl(x.c).n),danu:lista81(D,hoy81()).L.length,role:S.role,arOn:!!S.arOn,wz:!!S.wz,hist:S.hist.slice(-3).map(h=>h.x)}});
if(process.argv[2])await p.screenshot({path:process.argv[2]+'/r47d.png'});ok(r.rep&&r.mios.length===3&&r.danu===0,'se pasa los clientes solo por hoy (Danu se queda sin ellos)',r);
ok(r.role==='rep'&&r.arOn&&!r.wz&&r.stops===3,'y entra directo a su ruta',r);
ok(r.hist.some(x=>/Hoy sí reparte/.test(x))&&r.hist.some(x=>/Pasó 3 clientes con/.test(x)),'queda en el historial',r.hist);
r=await p.evaluate(()=>{var c=cl(S.cli.find(c=>c.n==='C1').id);return c.chofer!==ADM85});ok(r,'su chofer fijo no cambia (mañana regresan a Danu)',r);
await p.close();
/* 2 · escoger uno por uno */
p=await nueva();await tocar(p,'main [data-act="rep47"]');await p.waitForTimeout(150);await op(p,'Escoger');await p.waitForTimeout(150);
await tocar(p,'#wzov [data-act="wzsig"]');await p.waitForTimeout(100);r=await p.evaluate(()=>S.wz.err);ok(/Marca al menos/.test(r||''),'si no marca nada, le pide marcar uno',r);
await p.evaluate(()=>{var b=[...document.querySelectorAll('#wzov [data-act="rep47s"]')].filter(x=>/C2/.test(x.textContent))[0];b.click()});await p.waitForTimeout(100);
r=await p.evaluate(()=>[...document.querySelectorAll('#wzov [data-act="rep47s"][aria-pressed="true"]')].length);ok(r===1,'marca un cliente',r);
await tocar(p,'#wzov [data-act="wzsig"]');await p.waitForTimeout(100);await tocar(p,'#wzov [data-act="wzfin"]');await p.waitForTimeout(500);
r=await p.evaluate(()=>{var D=S.choferes.find(c=>c.n==='Danu').id;return {mios:lista81(ADM85,hoy81()).L.map(x=>cl(x.c).n),danu:lista81(D,hoy81()).L.map(x=>cl(x.c).n),role:S.role}});
ok(r.mios.join()==='C2'&&r.danu.length===2&&r.danu.indexOf('C2')<0&&r.role==='rep','solo se pasa el que marcó y entra a su ruta',r);
await p.close();
/* 3 · atrás y cerrar no cambian nada */
p=await nueva();await tocar(p,'main [data-act="rep47"]');await p.waitForTimeout(150);await tocar(p,'#wzov [data-act="wzx"]');await p.waitForTimeout(150);
r=await p.evaluate(()=>({rep:admRep85(),wz:!!S.wz,role:S.role}));ok(!r.rep&&!r.wz&&r.role==='admin','con × no cambia nada',r);await p.close();
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
