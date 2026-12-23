/* 64 · en el periodo de arranque, contar cajas llenas de más suma esas taras al saldo (las taras cuadran); fuera del arranque no */
const {chromium}=require('playwright');let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
(async()=>{const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:412,height:900}})).newPage();p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
await p.addInitScript(()=>{window.__pnTest=1;window.__hora93=9;window.__vac62No=1});await p.goto('file:///mnt/user-data/outputs/platanos-primera-vez.html');await p.waitForTimeout(800);
await p.evaluate(()=>{var U=S.setup;U.veh=[{n:'Camioneta Uno',pl:'AAA1',plEdo:'Baja California',comb:'Gasolina',img:0,odo:1000}];U.per=[{n:'Danu',puesto:'chofer',tel:'1'}];
 U.cli=[{n:'C1',a:'x',tel:'1',dias:[0,1,2,3,4,5,6],cred:0,vac:0,ch:'0'}];U.prov=[];S.precio.R=275;S.precio.M=20;suAplicar();_pin.modo=null;S.role='admin';render()});
const cuenta=(rv,ra)=>p.evaluate(([rv,ra])=>{var d0=cajasDonde().tot-cajasEsperadas();S.cnt={tipo:'dia',rv:String(rv),ra:String(ra),mv:'',ma:''};S.cnt82={mot:'Otro',otro:'prueba'};
 var b=document.createElement('button');b.dataset.act='registrarcnt';document.body.appendChild(b);b.click();b.remove();
 return new Promise(r=>setTimeout(()=>r({antes:d0,despues:Math.round(cajasDonde().tot-cajasEsperadas()),mov:(S.cajasMov||[]).filter(m=>m.arr64).map(m=>m.n)}),150))},[rv,ra]);
let r=await p.evaluate(()=>{if(!arr33Activo())arr33Empieza();S.inv.verdes=0;S.inv.maduras=0;S.cajasT0=cajasDonde().tot-cajasMovTot();return arr33Activo()});
ok(r,'el periodo de arranque está activo',r);
r=await cuenta(60,20);
ok(Math.abs(r.despues)<0.5&&JSON.stringify(r.mov)==='[80]','arranque: contar 60 + 20 cajas llenas no deja "sobran 80"',r);
r=await p.evaluate(()=>{S.arr33.term=1;return arr33Activo()});
r=await cuenta(62,20);
ok(JSON.stringify(r.mov)==='[80]','fuera del arranque no se agregan movimientos de taras',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
