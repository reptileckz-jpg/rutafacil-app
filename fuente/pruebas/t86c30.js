/* 86 · 186 · "Compra en 30 días" sale de las ventas de los últimos 30 días y baja */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/platanos-primera-vez.html');await p.waitForTimeout(800);
const r=await p.evaluate(()=>{var U=S.setup;U.veh=[{n:'Camioneta Uno',pl:'AAA1',plEdo:'Baja California',comb:'Gasolina',img:0,odo:1000}];U.per=[{n:'Danu',puesto:'chofer',tel:'1'}];
 U.cli=[{n:'C1',a:'x',tel:'1',dias:[0,1,2,3,4,5,6],cred:0,vac:0,ch:'0'},{n:'C2',a:'y',tel:'2',dias:[0,1,2,3,4,5,6],cred:0,vac:0,ch:'0'}];U.prov=[];S.precio.R=275;S.precio.M=20;suAplicar();_pin.modo=null;
 var c1=S.cli[0],c2=S.cli[1],ch=S.choferes[0].id;c1.c30=39878;c2.c30=8260;
 var d=n=>iso(new Date(TODAY.getTime()-n*864e5));S.rutasHist=[{f:d(5),ch:ch,log:[{c:c1.id,total:1000},{c:c1.id,total:500,anul:1}]},{f:d(40),ch:ch,log:[{c:c1.id,total:9000},{c:c2.id,total:7000}]}];
 S.role='admin';render();return [c1.c30,c2.c30]});
ok(r[0]===1000,'solo cuentan las ventas de 30 días, sin las anuladas',r);
ok(r[1]===0,'un cliente sin ventas en 30 días queda en 0',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
