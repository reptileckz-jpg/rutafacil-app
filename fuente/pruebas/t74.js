/* 74 · "Lo que va a salir": el sueldo de esta semana igual que en Sueldos; sin sueldo puesto, avisa */
const {chromium}=require('playwright');let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
(async()=>{const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:412,height:900}})).newPage();p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
await p.addInitScript(()=>{window.__pnTest=1;window.__hora93=9});await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(800);
let r=await p.evaluate(()=>{var c=S.choferes.filter(x=>x.puesto==='chofer')[0];var k=szCalc(c);var m=k.pagar!=null?num(k.pagar):num(k.br);var L=salirItems(7).filter(x=>x.g==='Sueldos'&&x.t.indexOf(c.n)>-1);return {m:r2(m),it:L[0]&&L[0].m,t:L[0]&&L[0].t,vacio:k.vacio}});
ok(r.vacio||!(r.m>0)||Math.abs(r.it-r.m)<0.5,'el sueldo de esta semana en "Lo que va a salir" es el mismo que en Sueldos',r);
r=await p.evaluate(()=>{var c=S.choferes.filter(x=>x.puesto==='chofer')[0];var z0=JSON.stringify(c.sz);c.sz={tipo:'dia',porDia:0};var L=salirItems(7).filter(x=>x.g==='Sueldos'&&x.t.indexOf(c.n)>-1).map(x=>x.t);var h=salirHTML();c.sz=JSON.parse(z0);return {L,h:/les? falta/.test(h)}});
ok(/falta ponerle su sueldo/.test(r.L[0]||'')&&r.h,'sin sueldo puesto: "falta ponerle su sueldo" y aviso en la tarjeta',r);
r=await p.evaluate(()=>{var k=S.fijos;S.fijos=[{n:'Renta',m:'3000',frec:'mensual',dia:'1'},{n:'Mi sueldo',m:'9533',frec:'quincenal',dia:'15',retiro:true}];var h=fijosHTML();var fm=fijoMes();S.fijos=k;return {fm,t:h.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ')}});
ok(r.fm===3000&&/Más tu sueldo: \$19,066/.test(r.t)&&/Todo lo que sale de la caja al mes: \$22,066/.test(r.t),'Gastos fijos: el negocio $3,000, más tu sueldo $19,066, total $22,066',r);
r=await p.evaluate(()=>{var k=S.fijos;var f1={n:'Renta',m:'3000',frec:'mensual',dia:'1',pag:''},f2={n:'Renta',m:'3000',frec:'mensual',dia:'1',pag:'',alta74:iso(TODAY)};S.fijos=[f1,f2];var a=!!fijoPrev(f1),b2=!!fijoPrev(f2),pg=fijoPag(f2);S.fijos=k;return {viejo:a,nuevo:b2}});
ok(r.viejo&&!r.nuevo,'renta dada de alta hoy: no sale vencida de antes; la que ya existía sigue igual',r);
r=await p.evaluate(()=>{var ce=cajaEsp;cajaEsp=function(){return -9143};S.bancoMov=(S.bancoMov||[]).concat([{m:-500,t:'prueba'}]);var bs=bancoSaldo();var L=casos6().filter(c=>c.neg74).map(c=>c.tit);S.desc6v='ab';S.tab.admin='desc6';render();var t=document.querySelector('main').innerText;S.caso6k='N|caja';S.tab.admin='caso6';render();var t2=document.querySelector('main').innerText;cajaEsp=ce;S.bancoMov.pop();S.tab.admin='inicio';render();return {L,bs,en:/La caja está en negativo/.test(t),det:/Dónde buscar/.test(t2)}});
ok(r.L.some(x=>/caja está en negativo: −\$9,143/.test(x))&&(r.bs>=-0.5||r.L.some(x=>/banco/.test(x)))&&r.en&&r.det,'Descuadres: caja o banco en negativo salen como caso, con qué pasa y dónde buscar',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
