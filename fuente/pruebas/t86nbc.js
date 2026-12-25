/* 86 · al abrir el mismo día, lo que el celular cambió y no alcanzó a subir ya no lo borra la nube (venta y deuda) */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const prep=`(function(){NB.on=true;NB.listo=true;NB.user={uid:'u1'};NB.perfil={rol:'admin'};NB.ad={inc:function(n){return {__inc:n}},del:function(){return '__del'},set:function(){return Promise.resolve()},get:function(){return Promise.resolve(null)}};NB.pend=0;S.diaNube=iso(TODAY);
 window.U86=nbUnidades();window.aDoc=function(u){var L=nbCodifica(u,u.get()),d={k:L.k};Object.keys(L).forEach(function(f){if(f==='k')return;if(f==='r'){d.r=L.r;return}var s=f[0],k=f.slice(2);d[s]=d[s]||{};d[s][s==='c'&&k===''?'_':k]=L[f]});return {id:u.id,data:d}};
 window.base=function(){var C={},docs=[];U86.forEach(function(u){var v;try{v=u.get()}catch(e){return}if(v===undefined)return;var L=nbCodifica(u,v);if(!L)return;C[u.id]=JSON.parse(JSON.stringify(L));docs.push(JSON.parse(JSON.stringify(aDoc(u))))});return {C:C,docs:docs}}})()`;
let r=await p.evaluate((prep)=>{eval(prep);var B=base();S.cliCnt=S.cliCnt||{};var K='zz86';S.cliCnt[K]=num(S.cliCnt[K]);B=base();var d0=num(S.cliCnt[K]);
 /* venta y abono hechos en el celular, sin subir */
 S.cliCnt[K]=r2(d0-50);S.log=(S.log||[]).concat([{id:'nv86',c:S.cli[0].id,R:1,total:450,pago:400,abono:50}]);
 NBC86.C0={u:'u1',dia:iso(TODAY),C:B.C};NBC86.cargando=false;nbPrimera(B.docs);
 return {cred:num(S.cliCnt[K]),esp:r2(d0-50),log:S.log.some(l=>l.id==='nv86')}},prep);
ok(r.cred===r.esp&&r.log,'la venta y el abono hechos sin subir se quedan al abrir',r);
r=await p.evaluate((prep)=>{eval(prep);var K='zz86';var d1=num(S.cliCnt[K]);var B=base();
 /* ya estaba subido: la nube y lo del celular tienen lo mismo → no se descuenta dos veces */
 NBC86.C0={u:'u1',dia:iso(TODAY),C:B.C};nbPrimera(B.docs);return {cred:num(S.cliCnt[K]),d1}},prep);
ok(r.cred===r.d1,'si ya estaba en la nube no se cuenta dos veces',r);
r=await p.evaluate((prep)=>{eval(prep);var K='zz86';var B=base();var d1=num(S.cliCnt[K]);
 /* otro celular abonó 100 en la nube y este celular no cambió nada → llega */
 var u=U86.filter(x=>x.id==='s~cliCnt')[0];var sv=S.cliCnt[K];S.cliCnt[K]=r2(sv-100);var dn=aDoc(u);S.cliCnt[K]=sv;var D=B.docs.map(x=>x.id==='s~cliCnt'?dn:x);
 NBC86.C0={u:'u1',dia:iso(TODAY),C:B.C};nbPrimera(D);return {cred:num(S.cliCnt[K]),esp:r2(d1-100)}},prep);
ok(r.cred===r.esp,'lo que cambió otro celular sí llega',r);
r=await p.evaluate((prep)=>{eval(prep);var K='zz86';var B=base();var d1=num(S.cliCnt[K]);S.cliCnt[K]=r2(d1+999);
 /* otro día: se queda la regla de antes (manda la nube) */
 NBC86.C0={u:'u1',dia:'2000-01-01',C:B.C};nbPrimera(B.docs);return {cred:num(S.cliCnt[K]),d1}},prep);
ok(r.cred===r.d1,'si el guardado es de otro día, manda la nube como antes',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
