/* 86 · corregir un gasto conserva fecha y caja; encargado: merma, mayoreo, límite, caso propio; "Ya apareció" quita el descuento */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>{ if(/Ya te regresó/.test(d.message())) d.dismiss(); else d.accept(); });await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const clk=(act,ds)=>p.evaluate(([a,d])=>{var bt=document.createElement('button');bt.dataset.act=a;Object.assign(bt.dataset,d||{});document.body.appendChild(bt);bt.click();bt.remove()},[act,ds]);
let r=await p.evaluate(()=>{S.role='admin';S.encOn=false;var ay=addD121(iso(TODAY),-1);S.gastos.push({t:'Gasto de ruta',m:60,n:'Estacionamiento',pago:'Efectivo de caja',caja:false,f:ay,ch:S.choferes[1].id});var i=S.gastos.length-1;window._gi=i;var c0=cajaEsp();S.gsheet={i:i,tipo:'Gasto de ruta',monto:'61',nota:'Estacionamiento',pago:'Efectivo de caja',foto:null,ref:''};return {c0,ay}});
await clk('gsave');await p.waitForTimeout(60);
let r2=await p.evaluate(()=>{var g=S.gastos[window._gi];return {m:g.m,f:g.f,caja:g.caja,c:cajaEsp()}});
ok(r2.m===61&&r2.f===r.ay&&r2.caja===false,'corregir conserva fecha y que no salió de la caja',r2);ok(Math.abs(r2.c-r.c0)<0.01,'la caja no cambia',[r.c0,r2.c]);
/* encargado */
r=await p.evaluate(()=>{var ch=S.choferes.filter(c=>c.puesto==='chofer')[0];S.enc={ch:ch.id,p:{cierres:true},desde:iso(TODAY),hasta:addD121(iso(TODAY),5)};S.encOn=true;return {vig:enc83()}});
ok(r.vig,'encargado activo',r);
await p.evaluate(()=>{S.cnt82={mot:'Se echó a perder (merma)'}});let m0=await p.evaluate(()=>S.mermas.length);await clk('registrarcnt');let m1=await p.evaluate(()=>S.mermas.length);ok(m0===m1,'el encargado no registra merma',[m0,m1]);
r=await p.evaluate(()=>{var c=S.cli[0];c.mayoreo=false;return c.id});await clk('climay',{id:String(r)});ok(!(await p.evaluate(id=>cl(id).mayoreo,r)),'el encargado no da mayoreo para siempre');
r=await p.evaluate(()=>{var c=S.cli[0];c.lim=1000;S.cliEdit=c.id;S.ce=Object.assign({},c,{lim:5000});return c.id});await clk('cesave');ok((await p.evaluate(id=>cl(id).lim,r))===1000,'el encargado no sube el límite de crédito');
r=await p.evaluate(()=>{S.faltantes=S.faltantes||[];var ch=S.enc.ch;S.faltantes.push({ch:ch,m:420,fecha:iso(TODAY),desc:true,pend:true,txt:'entregó de menos'});var cs=casos6().filter(x=>x.tipo==='F'&&+x.x.ch===+ch)[0];return cs&&cs.k});
await clk('desc6ok',{k:r});ok(await p.evaluate(k=>{var s=(S.casos6||{})[k];return !s||s.est!=='res'},r),'el encargado no resuelve su propio caso');
/* dueño: Ya apareció quita el descuento */
await p.evaluate(()=>{S.encOn=false});await clk('desc6ok',{k:r});await p.waitForTimeout(60);
r=await p.evaluate(()=>{var f=S.faltantes[S.faltantes.length-1];return {desc:f.desc}});ok(r.desc===false,'"Ya apareció" le quita el descuento al chofer',r);
r=await p.evaluate(()=>{S.mermas=S.mermas||[];S.mermas.push({tipo:'Faltante al regresar',fecha:iso(TODAY),R:1,M:0,valor:450,txt:'de Danu'});var cs=casos6().filter(x=>x.tipo==='K')[0];window._m0=S.inv.maduras;return cs&&cs.k});
await clk('desc6ok',{k:r});await p.waitForTimeout(80);r=await p.evaluate(()=>S.inv.maduras-window._m0);ok(r===1,'"Ya apareció" de una caja la regresa a la bodega',r);
r=await p.evaluate(()=>{S.enc={ch:S.enc.ch,p:{cierres:true,pagos:true,lim:5000},desde:iso(TODAY),hasta:addD121(iso(TODAY),5)};S.encOn=true;render();S.chofHoy=S.enc.ch;var i0=S.inv.maduras;var bt=document.createElement('button');bt.dataset.act='recep';document.body.appendChild(bt);bt.click();bt.remove();render();var n0=S.avPrecio.length;var gb=document.createElement('button');gb.onclick=()=>S.gastos.push({t:'Otro',m:300,n:'limpieza de bodega',f:iso(TODAY)});document.body.appendChild(gb);gb.click();gb.remove();render();var A=S.avPrecio.slice(n0).join(' | ');return {i:S.inv.maduras-i0,a:A,e:enc83(),E:JSON.stringify(ENC86),g:S.gastos.length,r:S.role}});
ok(r.i===0,'el encargado no recibe la fruta de su propio cierre',r);ok(/URGENTE: .*encargado\) registró un gasto/.test(r.a),'gasto del encargado: URGENTE al dueño',r);
r=await p.evaluate(()=>{S.encOn=false;S.enc=null;var ch=S.choferes.filter(c=>c.puesto==='chofer')[0].id;var f=iso(TODAY);S.faltantes=(S.faltantes||[]).filter(x=>x.fecha!==f);S.faltantes.push({ch:ch,m:450,fecha:f,desc:true,pend:true,txt:'Cobró y canceló la entrega de X',can86:1});S.faltantes.push({ch:ch,m:450,fecha:f,desc:true,pend:true,rec:1,txt:'Faltó al regresar: 1 caja de roatán'});
 var L=casos6().filter(c=>c.tipo==='F'&&c.f===f);window._m1=S.inv.maduras;var c2=L.filter(c=>/Faltó/.test(c.tit))[0];return {n:L.length,u:new Set(L.map(c=>c.k)).size,k:c2&&c2.k}});
ok(r.n>=2&&r.u===r.n,'dos faltantes iguales del mismo día tienen casos distintos',r);
await clk('desc6ok',{k:r.k});await p.waitForTimeout(80);r=await p.evaluate(()=>{var F=S.faltantes.filter(x=>x.fecha===iso(TODAY));return {can:F.filter(x=>x.can86)[0].desc,caj:F.filter(x=>x.rec)[0].desc,bod:S.inv.maduras-window._m1}});
ok(r.can===true&&r.caj===false&&r.bod===1,'"Ya apareció" quita el descuento de la caja (no el otro) y la regresa a la bodega',r);
r=await p.evaluate(()=>{var ch=S.choferes.filter(c=>c.puesto==='chofer')[0].id;S.enc={ch:ch,p:{cierres:true,pagos:true},desde:iso(TODAY),hasta:addD121(iso(TODAY),5)};S.encOn=true;S.cfg.encLimPago=500;render();var n0=S.avPrecio.length;
 S.gastos.push({t:'Sueldos',m:777,n:'nube',f:iso(TODAY)});render();var falso=S.avPrecio.slice(n0).some(a=>/777/.test(a));
 var c=S.cargas[0];c.pagos=c.pagos||[];c.pagos.push({prov:c.prov,m:200,forma:'Efectivo',f:iso(TODAY),q:chofN(ch)+' (encargado)'});render();var pv=S.avPrecio.slice(n0).some(a=>/le pagó \$200/.test(a));
 var bt=document.createElement('button');bt.dataset.act='pagook';bt.dataset.n=encodeURIComponent('Proveedor X');bt.dataset.m='400';document.body.appendChild(bt);var np=(S.pagoPide||[]).length;bt.click();bt.remove();
 return {falso,pv,pide:(S.pagoPide||[]).length-np}});
ok(!r.falso,'lo que llega de la nube no se marca como del encargado',r);ok(r.pv,'pago a proveedor del encargado: URGENTE',r);ok(r.pide===1,'el tope cuenta lo pagado en el día (200 + 400 > 500)',r);
r=await p.evaluate(()=>{var ch=S.enc.ch;var gb=document.createElement('button');gb.onclick=()=>S.gastos.push({t:'Otro',m:100,n:'caseta',f:iso(TODAY)});document.body.appendChild(gb);gb.click();gb.remove();render();S.encOn=false;var enc=S.enc;var i=S.gastos.length-1;var c0=cajaEsp();var n0=S.faltantes.length;window.__no=1;anularPide('g',i,'x');S.anF.mot='No se hizo';anularHaz();return {dc:r2(cajaEsp()-c0),f:S.faltantes.length-n0}});
ok(r.dc===0&&r.f===1,'anular un gasto de caja del encargado que no regresó el dinero: la caja no sube y se le anota',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
