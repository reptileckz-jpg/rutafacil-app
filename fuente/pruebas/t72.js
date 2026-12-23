/* 72 · el ticket por WhatsApp se confirma: tocar "Mandar" ya no lo da por enviado en notas con deuda o abono */
const {chromium}=require('playwright');let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
(async()=>{const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:412,height:900}})).newPage();p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
await p.addInitScript(()=>{window.__pnTest=1;window.__hora93=9;window.__vac62No=1;window.open=function(){return null}});await p.goto('file:///mnt/user-data/outputs/platanos-primera-vez.html');await p.waitForTimeout(800);
let r=await p.evaluate(()=>{var U=S.setup;U.veh=[{n:'Camioneta Uno',pl:'AAA1',plEdo:'Baja California',comb:'Gasolina',img:0,odo:1000}];U.per=[{n:'Danu',puesto:'chofer',tel:'1'}];
 U.cli=[{n:'C1',a:'x',tel:'6641234567',dias:[0,1,2,3,4,5,6],cred:0,vac:0,ch:'0'}];U.prov=[];S.precio.R=260;S.precio.M=20;suAplicar();_pin.modo=null;
 S.role='rep';S.salida.ok=true;S.tab.rep='nota';S.nota={cli:'C1',tel:'6641234567',total:520,pago:0,abono:0,cred:520,folio:1,f:iso(TODAY),lin:[]};render();
 var b=document.querySelector('[data-act="tkwa"]');if(b)b.click();
 return new Promise(res=>setTimeout(()=>{render();res({wa:S.nota.waOk,pend:S.nota.waPend72,preg:!!document.querySelector('[data-act="wa72si"]'),hecho:tkHecho(S.nota)})},400))});
ok(!r.wa&&r.pend&&r.preg&&!r.hecho,'tocar "Mandar por WhatsApp" ya no da el ticket por enviado: pregunta si se mandó',r);
r=await p.evaluate(()=>{document.querySelector('[data-act="wa72si"]').click();return {wa:S.nota.waOk,hecho:tkHecho(S.nota),act:(S.actDia||[]).some(a=>/dijo que le mandó su ticket/.test(a.x))}});
ok(r.wa&&r.hecho&&r.act,'"Sí, ya se lo mandé": queda enviado y anotado en "Lo que pasó hoy"',r);
r=await p.evaluate(()=>{S.nota=null;S.cierre.gxConf=true;S.cierre.corte={ent:100};var m=confMsg({act:'enviar'});S.cierre.corte=null;return m&&m.m});
ok(/Entregas \$100/.test(r||'')&&/debías/.test(r||''),'la confirmación del cierre dice lo que él entrega ($100) y lo que debía',r);
r=await p.evaluate(()=>{S.role='admin';S.modal=null;S.rutaDia80=iso(new Date(TODAY.getTime()-864e5));S.cierreReg={rec:100,f:null};S.sz9av={};var c=S.choferes.filter(x=>x.puesto==='chofer')[0];S.chofHoy=c.id;sz9AlRecibir();var m=S.modal;S.modal=null;return m&&m.t});
ok(!r,'el cierre cargado es de ayer: no sale "Ya recibiste el cierre … día de pago" al abrir',r);
r=await p.evaluate(()=>!!document.getElementById('pin72'));ok(r,'pantalla del PIN se puede deslizar en celulares chicos',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
