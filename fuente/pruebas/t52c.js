/* 52c · odómetro: el chofer no cambia el de salida en el cierre; km imposibles: 1er Enviar avisa, 2º manda y le avisa al dueño; salto enorme al salir se confirma */
const {chromium}=require('playwright');let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(900);
let r=await p.evaluate(()=>{var D=S.choferes.filter(c=>esCh(c))[0];S.role='rep';S.chofHoy=+D.id;S.pinOk[pinKey()]=true;S.pinOk['c:'+D.id]=true;S.salida.ok=true;S.salida.f7=iso(TODAY);S.rutaDia80=iso(TODAY);S.cierre.sent=false;S.cierre.odoIni=88412;S.cierre.odo=88470;S.cierre.odoFalta181=true;S.tab.rep='cierre';S.cierreP=0;render();
 var f=document.getElementById('odoIni181');var campo=!!f;if(f){f.value='88460';f.dispatchEvent(new Event('input',{bubbles:true}))}return {campo,odoIni:S.cierre.odoIni}});
ok(!r.campo&&r.odoIni===88412,'en el cierre el chofer ya no ve ni cambia "Odómetro con el que SALIÓ"',r);
r=await p.evaluate(()=>{S.cierre.odo=99999;S.cierre.ev79={ok:true};var T=[],_t=toast;toast=function(x){T.push(x);return _t.apply(this,arguments)};var a0=S.avPrecio.length;var bt=document.createElement('button');bt.dataset.act='enviar';document.querySelector('main').appendChild(bt);bt.click();bt.remove();var s1=!!S.cierre.sent;
 return {s1,T:T.join('|'),av:S.avPrecio.slice(a0).join('|')}});
ok(!r.s1&&/Revisa el odómetro FINAL/.test(r.T)&&!r.av,'km imposibles: el primer Enviar no manda y le pide revisar el FINAL',r);
r=await p.evaluate(()=>{var a0=S.avPrecio.length;var bt=document.createElement('button');bt.dataset.act='enviar';document.querySelector('main').appendChild(bt);bt.click();bt.remove();return {km52:S.cierre.km52,av:S.avPrecio.filter(x=>/Revisa los km/.test(x)).join('|'),bloq:/Revisa el odómetro FINAL/.test((document.querySelector('.toast,#toast')||{}).textContent||'')}});
ok(/Revisa los km de .*88,412.*99,999/.test(r.av),'si insiste: pasa y al dueño le llega "Revisa los km"',r);
r=await p.evaluate(()=>{S.salida.ok=false;S.cierre.sent=false;var v=vehHoy();v.odo=88412;S.cierre.odoIni=99999;delete S.salida.odoConf52;var a0=S.avPrecio.length;var m1=salFalta124(3)||'';var av=S.avPrecio.slice(a0).join('|');var m2=salFalta124(3)||'';S.cierre.odoIni=88500;var m3=salFalta124(3)||'';return {m1,m2,m3,av}});
ok(/11,587 km más que el último/.test(r.m1)&&/Revisa el odómetro de/.test(r.av),'al salir con 99,999 (último 88,412): pide revisarlo y avisa al dueño',r);
ok(!/km más que el último/.test(r.m2)&&!/km más que el último/.test(r.m3),'si lo confirma o lo corrige, ya deja seguir',r);
r=await p.evaluate(()=>FALLO77.n);ok(r===0,'sin fallas al dibujar',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
