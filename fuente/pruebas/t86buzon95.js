/* 95 · primera vez completa y colchón de 2 semanas: lo que se pide sí se usa, la fecha del teléfono no reabre el colchón, los ajustes son del administrador */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,400):''))};
const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:390,height:844}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/platanos-primera-vez.html');await p.waitForTimeout(900);const ev=(f,a)=>p.evaluate(f,a);let r;
r=await ev(()=>{S.setup.fin=false;window.__pnTest=0;S.setup.p=1;var a=setupHTML();S.setup.p=6;var c=setupHTML();S.setup.p=0;window.__pnTest=1;return {kg:/cfg\.kgCaja95/.test(a),bod:/Ubicaci[oó]n de la bodega/.test(a),bn:/cfg\.bancoIni95/.test(c),sb:/cfg\.sueldoBase95/.test(c),tara:/taraKg95/.test(a+c),largo:[a.length,c.length,setupHTML.toString().length]}});
ok(r.kg&&r.bod&&r.bn&&r.sb&&!r.tara,'primera vez pide kilos por caja, banco y sueldo (opcionales); no pide la tara, que ninguna cuenta usaba',r);
r=await ev(()=>{var U=S.setup;U.veh=[{n:'Uno',pl:'AAA1',plEdo:'Baja California',comb:'Gasolina',img:0,odo:1000}];U.per=[{n:'Danu',puesto:'chofer',tel:'1'},{n:'Pepe',puesto:'bodega',tel:'2'}];U.cli=[{n:'Mary',a:'x',tel:'6640000001',dias:[1],cred:0,vac:0,ch:'0'}];U.prov=[];S.precio.R=275;S.precio.M=20;
 S.cfg.kgCaja95='18';S.cfg.bancoIni95='5000';S.cfg.sueldoBase95='1200';S.cfg.comCaja95='10';suAplicar();var D=S.choferes.filter(c=>c.n==='Danu')[0],P=S.choferes.filter(c=>c.n==='Pepe')[0];
 var k=vlKgCaja();S.cargas.push({id:1,fecha:iso(TODAY),prov:'x',kgR:2200,pR:10,cajas:100,kgM:0,pM:0,t:{},est:'Recibida',otros:[],extras:[]});var k2=vlKgCaja();S.cargas.pop();
 return {banco:bancoSaldo?bancoSaldo():null,mov:S.bancoMov.length,base:D.sz.base,com:D.sz.comC,tipo:D.sz.tipo,bod:P.sz&&P.sz.base,k:k,k2:k2}});
ok(r.mov===1&&r.banco===5000,'el dinero del banco entra una sola vez como saldo inicial',r);ok(+r.base===1200&&+r.com===10&&r.tipo==='base'&&!r.bod,'sueldo y comisión quedan en el chofer (no en el de bodega)',r);
ok(r.k===18&&r.k2!==18,'kilos por caja: se usa lo que puso el dueño hasta que haya una carga pesada',r);
r=await ev(()=>{var g=TODAY,d=n=>iso(new Date(g.getTime()+n*864e5));localStorage.removeItem('arr95ult');S.arr33={ini:d(-15),fin:d(-1)};S.arr33.ult95='';var a=arr33Activo();TODAY=new Date(g.getTime()-5*864e5);var b2=arr33Activo();TODAY=g;
 localStorage.setItem('arr95ult',d(400));S.arr33={ini:d(-2),fin:d(11),ult95:d(400)};var c=arr33Activo();localStorage.removeItem('arr95ult');return {a:a,atrasada:b2,loca:c}});
ok(!r.a&&!r.atrasada,'atrasar la fecha del teléfono no reabre el colchón',r);ok(r.loca,'una fecha loca del teléfono (un año adelante) no cierra el colchón antes de tiempo',r);
r=await ev(()=>{S.role='rep';var a=arr95Bloqueo('desc6aj');S.role='admin';return {ch:a,ad:arr95Bloqueo('desc6aj'),ad2:arr95Bloqueo('cajaaj86'),otro:arr95Bloqueo('pagarsz')}});
ok(r.ch&&!r.ad&&!r.ad2&&!r.otro,'el chofer no puede ajustar bodega ni caja; el administrador sí',r);
ok(!errs.length,'sin errores de página',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close();process.exit(nF?1:0)})();
