/* 92 · segunda corrida del juego de roles: comisión $20 doble por ventas recuperadas con folio repetido
   (arrastre ya registrado se corrige una vez), recepción con esperado recalculado y foto de lo que
   regresas con «No pude tomarla» con motivo, sin inventar foto */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);

/* 1) Comisión doble: recuperadas sin id ni hora, folio repetido con una ya pagada; arrastre ya registrado */
let r=await p.evaluate(()=>{S.role='admin';S.encOn=false;var ch=S.choferes.filter(c=>c.puesto==='chofer')[0];
 ch.sz={tipo:'base',base:1200,comC:10,comK:0,comViaje:0};ch.ing='';ch.baja118='';ch.faltas118=[];ch.vac118=[];ch.desc118=0;
 S.precio.R=450;
 var d=function(n){return iso(new Date(TODAY.getTime()-n*864e5))};
 var ini=d(14),hasta=d(8),rec=d(12),pag=d(10),ini2=d(7),fin2=d(1);
 var rec17=[{c:S.cli[0].id,R:1,M:0,V:1,total:450,pago:450,abono:0,folio107:'B-0236',_k:'rec92a'},
            {c:S.cli[1].id,R:1,M:0,V:1,total:450,pago:450,abono:0,folio107:'B-0236',_k:'rec92b'}];
 var pag19={id:'v92pag',c:S.cli[2].id,R:1,M:0,V:1,total:450,pago:450,abono:0,folio107:'B-0236',h:'11:20'};
 S.rutasHist=(S.rutasHist||[]).filter(x=>!(x&&+x.ch===+ch.id&&x.f>=ini&&x.f<=fin2));
 S.rutasHist.push({f:rec,ch:ch.id,log:rec17,enviado:true},{f:pag,ch:ch.id,log:[pag19],enviado:true});
 ch.comPag86={ini:ini,hasta:hasta,ids:['v92pag']};
 S.pagosSueldo=(S.pagosSueldo||[]).filter(x=>!(x&&+x.ch===+ch.id&&x.ini>=ini));
 S.pagosSueldo.push({ch:ch.id,f:hasta,ini:ini,fin:hasta,m:1500,det86:{gano:1500,bo:0,ad:0,fa:0,queda:0}});
 var f1=comFalta86(ch),hist1=S.hist.filter(x=>/ya estaba pagada/.test(x.x)).length;
 var f2=comFalta86(ch),hist2=S.hist.filter(x=>/ya estaba pagada/.test(x.x)).length;
 /* nómina siguiente ya registrada con el doble: base 1200 + comisión 243.56 + 20 = 1463.56, arrastre 335.44 */
 S.rutasHist.push({f:ini2,ch:ch.id,log:[{id:'v92sem',c:S.cli[2].id,R:24,M:0,V:24,total:10800,pago:10800,abono:160.2}],enviado:true});
 S.pagosSueldo.push({ch:ch.id,f:fin2,ini:ini2,fin:fin2,m:0,det86:{gano:1463.56,bo:0,ad:0,fa:1799,queda:335.44}});
 S.faltantes=(S.faltantes||[]).filter(x=>!(x&&+x.ch===+ch.id&&x.pend));
 S.faltantes.push({ch:ch.id,m:335.44,fecha:fin2,desc:true,pend:true,arrastre:true,txt:'Lo que faltó descontar'},
                  {ch:ch.id,m:10,fecha:iso(TODAY),desc:true,pend:true,txt:'Cobro'});
 ch.comPag86={ini:ini2,hasta:fin2,ids:['v92sem']};
 var antes=r2(sum(S.faltantes.filter(x=>x.pend),x=>x.m));
 var n1=corrArrastreB97(),arr=S.faltantes.filter(x=>x.arrastre)[0],pago=S.pagosSueldo[S.pagosSueldo.length-1];
 var despues=r2(sum(S.faltantes.filter(x=>x.pend),x=>x.m));
 var n2=corrArrastreB97();
 /* venta legítima del sábado (fin2) vuelta 3: $10 una sola vez, aunque haya copia repetida */
 var v3={id:'v92v3',c:S.cli[2].id,R:1,M:0,V:1,total:450,pago:450,abono:0,folio107:'B-0300',h:'18:05'};
 S.rutasHist.push({f:fin2,ch:ch.id,n120:3,parcial120:1,log:[v3],enviado:true},
                  {f:fin2,ch:ch.id,log:[Object.assign({},v3)],enviado:true});
 var f3=comFalta86(ch),f4=comFalta86(ch);
 return {m1:f1.m,hist1:hist1,m2:f2.m,hist2:hist2,antes:antes,n1:n1,arr:arr.m,gano:pago.det86.gano,queda:pago.det86.queda,despues:despues,n2:n2,arr2:arr.m,m3:f3.m,l3:f3.L.length,m4:f4.m}});
ok(r.m1===0&&r.m2===0,'recuperadas del 17 con folio B-0236 repetido ya no suman $20',r);
ok(r.antes===345.44&&r.n1===1&&r.arr===355.44&&r.gano===1443.56&&r.queda===355.44&&r.despues===365.44,'arrastre corregido $335.44 → $355.44; ganado $1,443.56; faltante $365.44',r);
ok(r.n2===0&&r.arr2===355.44,'correr la corrección otra vez no duplica',r);
ok(r.m3===10&&r.l3===1&&r.m4===10,'venta del sábado vuelta 3 queda $10 una sola vez para la semana siguiente',r);

/* 2) Recepción vuelta 2: esperado recalculado = 1, sin (+1) falso, sin reescribir el guardado */
r=await p.evaluate(()=>{var hoy=iso(TODAY),ch=S.choferes.filter(c=>c.puesto==='chofer')[0];
 S.role='admin';S.chofHoy=ch.id;S.rutaDia80=hoy;
 S.cierre={sent:true,salioR:2,salioM:0,fotoReg:'data:image/jpeg;base64,AA',res:{reg:0,regK:0,V:1,R:1,M:0,cbR:1,cbM:0,efectivo:450}};
 S.log=[{c:S.cli[0].id,R:1,M:0,V:1,total:450,pago:450,abono:0}];
 S.cambios=[{c:S.cli[1].id,R:1,M:0,f66:hoy,ch66:ch.id,dev:1,vPrev86:1}];
 S.rutasHist=(S.rutasHist||[]).filter(x=>!(x&&x.parcial120&&x.f===hoy&&+x.ch===+ch.id));
 S.rutasHist.push({f:hoy,ch:ch.id,n120:1,parcial120:1,log:[{c:S.cli[1].id,R:1,M:0,total:450,pago:450,abono:0}],res:{cbR:1,cbM:0},enviado:true});
 S.recep=null;
 var e=esperadoB92(),debe=rcDebe(),dif=recDifs(S.cierre.res,{R:1,M:0,V:1});
 recAplicar({R:1,M:0,V:1},'');
 var card=recepCard(S.cierre.res);
 return {cierto:e.cierto,calc:e.calc.reg,guard:e.guard.reg,debeR:debe.R,dR:dif.dR,card:card.replace(/<[^>]+>/g,' '),resReg:S.cierre.res.reg,esp:S.recep.esp92&&S.recep.esp92.reg}});
ok(r.cierto&&r.calc===1&&r.guard===0&&r.debeR===1&&r.dR===0,'esperado recalculado = 1 con certeza; contar 1 no marca (+1)',r);
ok(/esperaba 1/.test(r.card)&&!/\(\+1\)/.test(r.card)&&/guardado decía que regresaban 0/.test(r.card),'tarjeta sin (+1) falso y con nota del cierre guardado',r);
ok(r.resReg===0&&r.esp===1,'el cierre guardado no se reescribió; la recepción guarda el recalculado',r);

/* (unión) sin certeza manda el cierre guardado: la caja que falta sí se le anota al chofer */
r=await p.evaluate(()=>{S.role='admin';S.recep=null;S.precio.R=450;S.log=[];S.cierre={sent:true,salioR:null,res:{R:5,M:0,reg:1,regK:0,V:0,cbR:0,cbM:0,efectivo:330}};S.rcv={E:'330'};var e=esperadoB92(),d=recDifs(S.cierre.res,{R:0,M:0,V:0});return {cierto:e&&e.cierto,calc:e&&e.calc.reg,dR:d.dR,debe:rcDebe().R}});
ok(!r.cierto&&r.dR===-1&&r.debe===1,'sin certeza se cuenta contra el cierre guardado: falta 1 caja',r);

/* 3) Foto de lo que regresas: «No pude tomarla» con motivo permite enviar, sin inventar foto */
r=await p.evaluate(()=>{var ch=S.choferes.filter(c=>c.puesto==='chofer')[0];
 S.role='rep';S.chofHoy=ch.id;S.rutaDia80=iso(TODAY);
 S.cierre={sent:false,gxConf:true,salioR:2,salioM:0,fotoReg:null,res:null};
 S.log=[{c:S.cli[0].id,R:1,M:0,V:1,total:450,pago:450,abono:0}];
 S.cambios=[];S.rutasHist=[];S.recep=null;S.fotoNo=null;
 var h=cierre(),bloqueado=confMsg({act:'enviar'})===null;
 var bt=document.createElement('button');bt.dataset.act='fotono92';document.body.appendChild(bt);bt.click();bt.remove();
 var ventana=!!(S.fotoNo&&S.fotoNo.reg92);
 if(S.fotoNo)S.fotoNo.m='No prende la cámara';
 var bs=document.createElement('button');bs.dataset.act='fnsave';document.body.appendChild(bs);bs.click();bs.remove();
 var puede=confMsg({act:'enviar'})!==null;
 S.role='admin';S.cierre.res={reg:1,regK:0,V:1,R:1,M:0,cbR:0,cbM:0,efectivo:450};
 var card=recepCard(S.cierre.res);
 return {boton:/No pude tomarla/.test(h),bloqueado:bloqueado,ventana:ventana,mot:S.cierre.fotoRegNo92&&S.cierre.fotoRegNo92.mot,fotoReg:S.cierre.fotoReg,puede:puede,
  aviso:S.avPrecio.some(x=>/no tomó la foto "Foto de lo que regresas"/.test(x)),card:/No tomó la foto de lo que regresa/.test(card)}});
ok(r.boton&&r.bloqueado&&r.ventana,'la foto trae «No pude tomarla»; sin motivo el envío sigue bloqueado',r);
ok(r.mot==='No prende la cámara'&&r.fotoReg===null&&r.puede,'con motivo se puede enviar y fotoReg sigue null (no se inventa foto)',r);
ok(r.aviso&&r.card,'aviso al dueño y visible al recibir con el motivo',r);

ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
