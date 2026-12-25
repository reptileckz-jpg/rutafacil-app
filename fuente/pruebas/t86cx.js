/* 86 · segunda vuelta por "Guardar lo que cargué": avisa si sale a perder */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[],dl=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>{dl.push(d.message());d.accept()});await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(async()=>{S.role='rep';S.chofHoy=S.choferes.filter(x=>x.puesto==='chofer')[0].id;S.salida=Object.assign({},S.salida||{},{ok:true});S.log=[{id:'a1',c:S.cli[0].id,R:2,total:900,pago:900}];S.cierre={sent:true,res:{}};
 S.stops=S.cli.slice(0,3).map((c,i)=>({c:c.id,done:i===0}));S.cajas=1;S.inv.maduras=Math.max(5,S.inv.maduras||0);S.extras=S.extras||[];
 var av0=(S.avPrecio||[]).length;var n0=S.extras.length;S.extras.push({R:1,M:0});
 /* simula lo que hace cxsave: agrega la carga */
 var bt=document.createElement('button');bt.dataset.act='cxsave';document.body.appendChild(bt);S.extras.pop();
 var orig=S.cx;S.cx={R:'1',M:'0',foto:'x'};bt.click();await new Promise(r=>setTimeout(r,50));
 var v=perdV2_86();return {extras:S.extras.length-n0,malo:v&&v.malo,av:(S.avPrecio||[]).slice(av0).filter(x=>/cargó más/.test(x)).length}});
ok(r.extras===1,'se guardó la carga',r);
ok(!r.malo||r.av===1,'si sale a perder, al dueño le llega URGENTE',r);
ok(!r.malo||dl.some(m=>/con lo que cargaste/.test(m)),'y al chofer le sale el aviso',dl);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
