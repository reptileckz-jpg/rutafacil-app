/* 84 · viaje: pago a cada proveedor queda a ese proveedor; transferencia baja el banco; cajas de más preguntan; odómetro por vehículo */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,400):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(800);
let r=await p.evaluate(()=>{S.role='admin';S.pinOk[pinKey()]=true;vwNuevo();var v=S.vw;var pv=Object.keys(S.provDir);v.par.forEach((q,i)=>{q.prov=pv[i%pv.length];q.pk='10';q.cajas='5';q.kgNo='100';q.met='nopesa'});v.started=true;
 var L=vwSteps(),ak=L.filter(k=>/^a\d$/.test(k))[0];if(!ak)return {no:2,L};var ix=+ak[1],p2=v.par[ix];p2.pago='1000';p2.forma='Transferencia';p2.pg84=0;
 var c=vwCarga()||(vwCrearCarga(),vwCarga());var n0=(c.pagos||[]).length,b0=bancoSaldo();v.k=ak;var res=vwAvanzar();c=vwCarga();
 var nm=p2.prov==='__nuevo'?p2.np:p2.prov;return {res,ak,prov:nm,pg:(c.pagos||[]).slice(n0),db:r2(b0-bancoSaldo()),pagado:provPagado(c,nm)}});
ok(r.pg&&r.pg.length===1&&r.pg[0].prov===r.prov&&r.pg[0].m===1000,'el pago queda anotado al proveedor',r);
ok(r.db===1000,'por transferencia baja el banco',r);
r=await p.evaluate(()=>{var v=S.vw;var L=vwSteps(),ck=L.filter(k=>/^c\d$/.test(k))[0];if(!ck)return {no:1};var pR=v.par.filter(p=>p.t==='R'||p.u==='cajas')[0];if(!pR)return {no:2};v.vacias=80;pR.cajas=300;v.caj84=0;v.k=ck;var a=vwAvanzar();return {a,k:v.k,ck}});
ok(r.no||r.a===false,'300 cajas llenas con 80 vacías: pregunta antes de seguir',r);
r=await p.evaluate(()=>{var v=S.vw;var a=S.veh[0],b2=S.veh[1];v.veh=a.id;v.odoIni=String(a.odo);v.odoV84=null;render();v.veh=b2.id;render();return {o:v.odoIni,esp:String(b2.odo)}});
ok(r.o===r.esp,'al cambiar de vehículo el odómetro es el del nuevo',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
