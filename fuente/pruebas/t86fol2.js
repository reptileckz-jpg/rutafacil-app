/* 86 · 174 · el folio necesita números y no se puede repetir */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const r=await p.evaluate(()=>{S.role='rep';S.chofHoy=S.choferes.filter(x=>x.puesto==='chofer')[0].id;window.fp86=()=>'trans';var bt=document.createElement('button');bt.dataset.act='guardar';document.body.appendChild(bt);
 var o=[];var t=f=>{S.d={R:1};window.__folio86=f;S.toast='';bt.click();return {f:S.d.folio86||null,t:S.toast}};
 o.push(t('aaaa'));S.log=[{id:'z1',c:S.cli[0].id,R:1,total:450,pago:450,folio86:'5678'}];o.push(t('12345678'.slice(4)));o.push(t('9012'));o.push(t('a5678'));o.push(t('56-78'));return o});
ok(!r[0].f&&/números/.test(r[0].t),'"aaaa" no sirve',r);
ok(!r[1].f&&/ya se usó/.test(r[1].t),'un folio ya usado no se acepta',r);
ok(r[2].f==='9012','uno nuevo sí',r);
ok(!r[3].f&&/ya se usó/.test(r[3].t)&&!r[4].f,'"a5678" y "56-78" ya no se brincan el repetido',r.slice(3));
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
