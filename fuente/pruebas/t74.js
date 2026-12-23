/* 74 · "Lo que va a salir": el sueldo de esta semana igual que en Sueldos; sin sueldo puesto, avisa */
const {chromium}=require('playwright');let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
(async()=>{const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:412,height:900}})).newPage();p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
await p.addInitScript(()=>{window.__pnTest=1;window.__hora93=9});await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(800);
let r=await p.evaluate(()=>{var c=S.choferes.filter(x=>x.puesto==='chofer')[0];var k=szCalc(c);var m=k.pagar!=null?num(k.pagar):num(k.br);var L=salirItems(7).filter(x=>x.g==='Sueldos'&&x.t.indexOf(c.n)>-1);return {m:r2(m),it:L[0]&&L[0].m,t:L[0]&&L[0].t,vacio:k.vacio}});
ok(r.vacio||!(r.m>0)||Math.abs(r.it-r.m)<0.5,'el sueldo de esta semana en "Lo que va a salir" es el mismo que en Sueldos',r);
r=await p.evaluate(()=>{var c=S.choferes.filter(x=>x.puesto==='chofer')[0];var z0=JSON.stringify(c.sz);c.sz={tipo:'dia',porDia:0};var L=salirItems(7).filter(x=>x.g==='Sueldos'&&x.t.indexOf(c.n)>-1).map(x=>x.t);var h=salirHTML();c.sz=JSON.parse(z0);return {L,h:/les? falta/.test(h)}});
ok(/falta ponerle su sueldo/.test(r.L[0]||'')&&r.h,'sin sueldo puesto: "falta ponerle su sueldo" y aviso en la tarjeta',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
