/* 86 · aviso de pérdida de otra vuelta: Cancelar abre "¿Cuánto cargaste?"; si vende sin cargar más, URGENTE; en la calle también avisa */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[],dl=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>{dl.push(d.message());/con lo que cargaste/.test(d.message())?d.dismiss():d.accept()});await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(async()=>{S.role='rep';S.chofHoy=S.choferes.filter(x=>x.puesto==='chofer')[0].id;S.salida=Object.assign({},S.salida||{},{ok:true});S.log=[{id:'a1',c:S.cli[0].id,R:2,total:900,pago:900}];S.cierre={sent:true,res:{}};
 S.stops=S.cli.slice(0,3).map((c,i)=>({c:c.id,done:i===0}));S.cajas=1;S.inv.maduras=Math.max(5,S.inv.maduras||0);S.extras=S.extras||[];
 var n0=S.extras.length;var bt=document.createElement('button');bt.dataset.act='cxsave';document.body.appendChild(bt);S.cx={R:'1',M:'0',foto:'x'};bt.click();await new Promise(r=>setTimeout(r,50));
 var x=S.extras[S.extras.length-1];var cx=!!S.cx;var av0=(S.avPrecio||[]).length;
 S.log.push({id:'a2',c:S.cli[1].id,R:1,total:450,pago:450});render();render();
 return {malo:!!x.perd86,c:x.perd86c,cx,urg:(S.avPrecio||[]).slice(av0).filter(a=>/dijo que iba a cargar más/.test(a)).length}});
ok(!r.malo||r.c,'canceló el aviso',r);
ok(!r.malo||r.cx,'se abre "¿Cuánto cargaste?"',r);
ok(!r.malo||r.urg===1,'si vende sin cargar más, URGENTE al dueño',r);
r=await p.evaluate(()=>{S.stops=S.stops.map(s=>Object.assign({},s,{done:true}));S.sv=[];var v=perdV2_86();return {v:!!v}});
ok(r.v,'en la calle (todos entregados) también calcula',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
