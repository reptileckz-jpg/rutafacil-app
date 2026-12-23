/* 54 · cierre recibido que se "des-recibía": el admin se acuerda (marca y efectivo en caja) y no deja recibir dos veces; el chofer no cambia en la nube lo ya guardado;
   el tutorial espera a cualquier ventana; gasolina con precio por litro creíble */
const {chromium}=require('playwright');let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
(async()=>{const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:412,height:900}})).newPage();p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
await p.addInitScript(()=>{window.__pnTest=1;window.__hora93=9});await p.goto('file:///mnt/user-data/outputs/platanos-primera-vez.html');await p.waitForTimeout(800);
let r=await p.evaluate(()=>{var bv=document.getElementById('bienv');if(bv)bv.remove();
 var U=S.setup;U.veh=[{n:'Camioneta Uno',pl:'AAA1',plEdo:'Baja California',comb:'Gasolina',img:0,odo:1000},{n:'Camioneta Dos',pl:'BBB2',plEdo:'Baja California',comb:'Gasolina',img:0,odo:2000}];U.per=[{n:'Danu',puesto:'chofer',tel:'1'},{n:'Beto',puesto:'chofer',tel:'2'}];U.cli=[{n:'Doña Mary',a:'x',tel:'1',dias:[0,1,2,3,4,5,6],cred:0,vac:10,ch:'0'}];U.prov=[];S.precio.R=275;S.precio.M=20;suAplicar();_pin.modo=null;
 S.role='admin';S.tutVisto={rep:true,admin:true};localStorage.removeItem('rec54');REC54.m=null;
 var D=S.choferes.filter(c=>esCh(c)&&+c.id!==+S.chofHoy)[0],id=+D.id,ay=iso(new Date(TODAY.getTime()-864e5));
 var c0=S.cli.filter(c=>!c.oculto)[0];S.chSt=S.chSt||{};var o=chNuevo(id);o.rutaDia80=ay;o.salida.ok=true;o.invR=0;o.cierre.salioR=3;o.log=[{c:c0.id,R:3,M:0,pr:275,total:825,pago:825,abono:0,V:0,id:'x1'}];o.cierre.sent=false;S.chSt[id]=o;
 libera86(id);var k=Object.keys(S.atras93).filter(x=>!S.atras93[x].hecho)[0];atrasAbre93(k);S.cierreReg={rec:825};var n0=(S.cierresPrev||[]).length;atrasSale93(true);
 var e=S.atras93[k];return {k,hecho:!!e.hecho,cp:(S.cierresPrev||[]).length-n0,memo:!!rec54()[k]}});
ok(r.hecho&&r.cp===1&&r.memo,'se recibe el cierre atrasado: queda recibido, su efectivo en caja y el celular se acuerda',r);
const K=r.k;
r=await p.evaluate((k)=>{var e=S.atras93[k];delete e.hecho;delete e.rec;S.cierresPrev=S.cierresPrev.filter(c=>!c.atras94);render();return {hecho:!!S.atras93[k].hecho,cp:S.cierresPrev.filter(c=>c.atras94).map(c=>c.rec),lista:atrasLista93().length}},K);
ok(r.hecho&&JSON.stringify(r.cp)==='[825]'&&r.lista===0,'si la nube pierde la marca (y el efectivo de la caja), el administrador los regresa',r);
r=await p.evaluate((k)=>{var e=S.atras93[k];delete e.hecho;var T=[],_t=toast;toast=function(x){T.push(x);return _t.apply(this,arguments)};atrasAbre93(k);toast=_t;return {T:T.join('|'),atr:!!S.atr93,hecho:!!S.atras93[k].hecho,cp:S.cierresPrev.filter(c=>c.atras94).length}},K);
ok(/ya lo recibiste/.test(r.T)&&!r.atr&&r.hecho&&r.cp===1,'no deja recibir el mismo cierre dos veces',r);
r=await p.evaluate(()=>{var u=nbUnidades().find(x=>x.k==='atras93');var C0=NB.C[u.id];NB.C[u.id]={k:'m','e:viejo|#':'o','e:viejo|a':'1','e:viejo|hecho':'1'};var v={viejo:{a:2},nuevo:{b:2}};S.role='rep';var L=nbCodifica(u,v);S.role='admin';var L2=nbCodifica(u,v);NB.C[u.id]=C0;return {repA:L['e:viejo|a'],repH:L['e:viejo|hecho'],nuevo:L['e:nuevo|b'],admA:L2['e:viejo|a'],admH:L2['e:viejo|hecho']}});
ok(r.repA==='1'&&r.repH==='1'&&r.nuevo==='2'&&r.admA==='2'&&r.admH===undefined,'el chofer agrega cierres nuevos pero no cambia ni borra lo que ya está en la nube (el administrador sí)',r);
/* tutorial y ventanas */
r=await p.evaluate(()=>{S.role='admin';S.pinOk[pinKey()]=true;S.tut={k:'admin',i:0};S.modal=null;render();var t0=!!document.getElementById('tutov');abrirModal('Hoy es día de pago','x',[['Pagarle ahora','x54']]);render();var t1=!!document.getElementById('tutov');S.modal=null;render();var t2=!!document.getElementById('tutov');S.tut=null;render();return {t0,t1,t2,f:FALLO77.n}});
ok(r.t0&&!r.t1&&r.t2&&r.f===0,'con otra ventana abierta (día de pago) el tutorial espera; al cerrarla regresa',r);
/* gasolina */
r=await p.evaluate(()=>{S.role='rep';S.salida.ok=true;var T=[],_t=toast;toast=function(x){T.push(x);return _t.apply(this,arguments)};var v=vehHoy();v.capL=80;v.precio=24.5;S.cierre.tankIni='1/8';var R={};
 [['50'],['30'],['24.80']].forEach(function(x){S.rc={tipo:v.comb,precio:x[0],litros:'20',total:'',manual:false,foto:'data:image/jpeg;base64,AA'};T.length=0;var a0=S.avPrecio.length;var bt=document.createElement('button');bt.dataset.act='recargar';document.getElementById('root').appendChild(bt);bt.click();R[x[0]]={t:T.join('|'),av:S.avPrecio.slice(a0).filter(z=>/el litro/.test(z)).join('|')};v.precio=24.5});toast=_t;S.role='admin';return R});
ok(/Revisa el precio del ticket/.test(r['50'].t)&&!/Recarga registrada/.test(r['50'].t),'$50 el litro: no se acepta',r['50']);
ok(/Recarga registrada/.test(r['30'].t)&&/anotó \$30/.test(r['30'].av),'$30 el litro (la última vez $24.50): se registra y le llega aviso al dueño',r['30']);
ok(/Recarga registrada/.test(r['24.80'].t)&&!r['24.80'].av,'$24.80: normal, sin aviso',r['24.80']);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
