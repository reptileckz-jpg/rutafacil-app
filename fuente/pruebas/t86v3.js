/* 86 · la marca de "recibido hoy" ya no da por recibida la segunda vuelta; las reparaciones esperan a la nube */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';S.atr93=null;var ch=S.choferes.filter(c=>c.puesto==='chofer')[0].id,f=addD121(iso(TODAY),-1),k=ch+'|'+f;
 var A=[{id:'u1',c:S.cli[0].id,R:1,total:540,pago:540}],B=[{id:'u2',c:S.cli[1].id,R:2,total:1080,pago:1080}];
 S.rutasHist=(S.rutasHist||[]).filter(e=>!(+e.ch===+ch&&e.f===f));S.rutasHist.push({f:f,ch:ch,log:A,enviado:true,res:{efectivo:540},cierreReg82:{rec:540}});S.rutasHist.push({f:f,ch:ch,log:B,enviado:true,res:{efectivo:1080}});
 S.atras93=S.atras93||{};S.atras93[k]={id:ch,f:f,ef:1080,env:true,pack:{log:B,cierre:{sent:true,res:{efectivo:1080}}}};
 rec54()[k]={rec:{f:f,h:'18:00'},cp:null,dia56:1};
 /* nube todavía cargando: la reparación no corre ni se marca */
 S.rep86e=null;var on0=NB.on,li0=NB.listo;NB.on=true;NB.listo=false;rep86e();var esp=!S.rep86e;NB.on=on0;NB.listo=li0;
 render();var pend=!S.atras93[k].hecho,lista=atrasLista93().some(x=>(x.k||x)===k||JSON.stringify(x).indexOf(k)>=0);
 return {esp,pend,lista,n:atrasLista93().length}});
ok(r.esp,'con la nube cargando, la reparación espera (no se marca)',r);
ok(r.pend&&r.n>=1,'la segunda vuelta sigue pendiente aunque haya marca de recibido hoy',r);
r=await p.evaluate(()=>{var ch=S.choferes.filter(c=>c.puesto==='chofer')[0].id,f=addD121(iso(TODAY),-1),k=ch+'|'+f;atrasAbre93(k);var ab=!!S.atr93;if(S.atr93)atrasSale93(false);return {ab}});
ok(r.ab,'se puede abrir para recibirla',r);
r=await p.evaluate(()=>{var ch=S.choferes.filter(c=>c.puesto==='chofer')[0].id,f=addD121(iso(TODAY),-1),k=ch+'|'+f;S.atr93=null;S.atras93[k].hecho=1;S.atras93[k].rec={f:f,h:'07:13'};S.rep86e=null;render();
 return {pend:!S.atras93[k].hecho,av:S.avPrecio.some(a=>/falta recibir el cierre/.test(a)),hist:S.hist.some(h=>/Volvió a pendientes/.test(h.x))}});
ok(r.pend&&r.av&&r.hist,'reparación: la vuelta marcada recibida sin quién vuelve a pendientes, con aviso',r);
r=await p.evaluate(()=>{var ch=S.choferes.filter(c=>c.puesto==='chofer')[0].id,f=addD121(iso(TODAY),-3),k=ch+'|'+f;var A=[{id:'z1',c:S.cli[0].id,R:1,total:450,pago:450}];
 S.rutasHist.push({f:f,ch:ch,log:A,enviado:true,res:{efectivo:450},cierreReg82:{rec:450}});S.atras93[k]={id:ch,f:f,ef:450,env:true,pack:{log:A}};rec54()[k]={rec:{f:f,h:'18:00'},cp:null,dia56:1};render();
 return {hecho:!!S.atras93[k].hecho}});
ok(r.hecho,'el mismo cierre ya recibido sí se marca recibido (no sale dos veces)',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
