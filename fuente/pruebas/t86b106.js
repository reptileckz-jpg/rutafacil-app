/* 86 · 191-196 · fiar con permiso, folio solo números, ticket tras recuperar, aviso de salir con pérdida, gasto con foto negra repetido */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{var c=S.cli[0];S.permisos=[];return permFiarHTML(c)});
ok(/data-act="permpide"/.test(r),'la de fiar sigue dando el botón "Pedir permiso para fiarle"',r);
r=await p.evaluate(()=>typeof permHTML==='function'&&!/permpide/.test(permHTML()||''));ok(r,'la de permisos del celular ya no la tapa');
r=await p.evaluate(()=>{S.role='rep';var c=S.choferes.filter(x=>+x.id===+S.chofHoy)[0];var se=serie107(c);c.folio107=5;S.log=S.log||[];S.log.push({c:S.cli[0].id,folio107:se+'-0236',total:1});var n=folioNota107();S.log.pop();return {n,se}});
ok(r.n===r.se+'-0237','el siguiente ticket va después del más alto ya usado',r);
r=await p.evaluate(()=>{S.role='admin';var ch=S.choferes[0];S.perdPide86=[{ch:ch.id,cajas:1,gana:-90,f:iso(TODAY),est:'pend',t:Date.now()}];S.avPrecio=['URGENTE: '+ch.n+' quiere salir con 1 caja: la vuelta pierde ~$90.'];S.tab.admin='inicio';render();
 var bt=document.querySelector('[data-act="pp86no"]');if(!bt)return 'sin botón';bt.click();return S.avPrecio.length});
ok(r===0,'al contestar "salir con pérdida" se quita su URGENTE',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
