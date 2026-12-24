/* 85 · "Los que no tienen chofer": el cliente sí queda en la ruta del administrador */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/platanos-primera-vez.html');await p.waitForTimeout(900);
let r=await p.evaluate(()=>{var U=S.setup;U.veh=[{n:'NP300',pl:'A1',plEdo:'Baja California',comb:'Gasolina',img:0,odo:1000}];U.per=[{n:'Danu',puesto:'chofer',tel:'1'}];
 U.cli=[{n:'C1',a:'x',tel:'1',dias:[0,1,2,3,4,5,6],cred:0,vac:0,ch:'0'},{n:'Sin',a:'y',tel:'2',dias:[0,1,2,3,4,5,6],cred:0,vac:0,ch:''}];U.prov=[];S.precio.R=300;S.precio.M=20;suAplicar();S.chSt={};S.chofHoy=null;
 S.tutVisto={admin:true,rep:true};S.popVisto={admin:iso(TODAY)};S.role='admin';S.pinOk[pinKey()]=true;S.precio.conf=iso(TODAY);S.admRep85=null;var cs=S.cli.find(c=>c.n==='Sin');cs.chofer=null;render();
 var n=rep47Sin().length;WZ.rep47.guardar({que:'sin'});return {n,mios:lista81(ADM85,hoy81()).L.map(x=>cl(x.c).n)}});
ok(r.n>=1&&r.mios.indexOf('Sin')>-1,'el cliente sin chofer queda en su ruta',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
