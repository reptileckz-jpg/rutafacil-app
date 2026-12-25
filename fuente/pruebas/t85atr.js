/* 85 · abrir un cierre atrasado y salir sin recibirlo no cambia la bodega */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{S.role='admin';var ch=S.choferes.filter(c=>c.puesto==='chofer')[0].id;var pk=chNuevo(ch);pk.log=[{c:S.cli[0].id,R:2,M:0,total:520,pago:520,abono:0,f:'2026-10-27'}];
 pk.cierre={sent:true,res:{reg:2,regK:20,V:0,efectivo:520}};S.atras93={};S.atras93[ch+'|2026-10-27']={id:ch,f:'2026-10-27',env:true,why:'cierre',ef:520,cj:0,pack:pk};
 var k=ch+'|2026-10-27',i0={m:S.inv.maduras,k:S.inv.kgMaduro},out=[];
 for(var j=0;j<2;j++){atrasAbre93(k);regMov93(S);render();out.push([S.inv.maduras,S.inv.kgMaduro]);atrasSale93(false);render();out.push([S.inv.maduras,S.inv.kgMaduro])}
 return {i0,out}});
ok(r.out[1][0]===r.i0.m&&r.out[1][1]===r.i0.k&&r.out[3][0]===r.i0.m&&r.out[3][1]===r.i0.k,'salir sin recibir deja la bodega como estaba (dos veces)',r);
r=await p.evaluate(()=>{var ch=S.choferes.filter(c=>c.puesto==='chofer')[0].id,k=ch+'|2026-10-27';S.atras93[k].hecho=0;var i0=S.inv.maduras,out=[];
 for(var j=0;j<2;j++){atrasAbre93(k);regMov93(S);render();var t=document.querySelector('[data-act="tab"]');t.click();render();out.push([S.inv.maduras,!!S.atr93])}return {i0,out}});
ok(r.out.every(x=>x[0]===r.i0&&!x[1]),'salir por el menú de abajo también deja la bodega como estaba',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
