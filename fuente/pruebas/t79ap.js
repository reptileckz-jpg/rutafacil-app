/* 79 · apoyar a otro chofer: no se le pasan clientes a quien ya mandó su cierre; la recepción de un chofer no se le pega a otro */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const p=await b.newPage({viewport:{width:390,height:844}});await p.addInitScript(()=>{window.__pnTest=1;window.open=function(){return null}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);const ev=(f,a)=>p.evaluate(f,a);
let r=await ev(()=>{S.role='rep';S.chofHoy=1;S.pinOk[pinKey()]=true;S.salida.ok=true;S.cierre.sent=true;var T=[],_t=toast;toast=function(x){T.push(x);return _t.apply(this,arguments)};var n=(S.apoyos||[]).length;var t=document.createElement('button');t.dataset.act='apoyoofrece';document.body.appendChild(t);t.click();t.remove();toast=_t;return {T:T.join('|'),n0:n,n1:(S.apoyos||[]).length,sent:S.cierre.sent}});
ok(/Ya mandaste tu cierre/.test(r.T)&&r.n1===r.n0&&r.sent,'chofer con su cierre enviado no puede ofrecer apoyo (su cierre sigue enviado)',r);
r=await ev(()=>{S.cierre.sent=false;var T=[],_t=toast;toast=function(x){T.push(x);return _t.apply(this,arguments)};var t=document.createElement('button');t.dataset.act='apoyoofrece';document.body.appendChild(t);t.click();t.remove();toast=_t;return {T:T.join('|')}});
ok(!/Ya mandaste tu cierre/.test(r.T),'si no ha mandado su cierre, sí puede',r);
/* recepción de otro chofer */
r=await ev(()=>{S.cierre.sent=true;S.cierre.id79='abc';S.recep={k79:'abc',ch79:4,R:5};render();return {rec:S.recep}});
ok(r.rec===null,'una recepción hecha a otro chofer no se queda en este',r);
r=await ev(()=>{S.role='admin';S.chofHoy=null;var c=S.choferes.filter(z=>z.puesto==='chofer')[0];var vid=vehAsig(c.id);var _g=nbRGet;nbRGet=function(id,k){if(+id===+c.id&&k==='salida')return {ok:true};if(+id===+c.id&&k==='cierre')return {sent:false};return _g.apply(this,arguments)};try{vwNuevo()}catch(e){};S.vw=S.vws[S.vws.length-1]||S.vw;S.vw.veh=null;var T=[],_t=toast;toast=function(x){T.push(x);return _t.apply(this,arguments)};
 var t=document.createElement('button');t.dataset.act='vwveh';t.dataset.id=vid;document.body.appendChild(t);var v0=S.vw&&S.vw.veh;t.click();var v1=S.vw&&S.vw.veh;t.click();var v2=S.vw&&S.vw.veh;t.remove();toast=_t;nbRGet=_g;return {vid,T:T.join('|'),v0,v1,v2}});
ok(r.vid!=null&&/en su ruta ahora mismo/.test(r.T)&&r.v1===r.v0&&String(r.v2)===String(r.vid),'armar viaje con el vehículo que trae un chofer en ruta: avisa; con el 2º toque sí lo toma',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
