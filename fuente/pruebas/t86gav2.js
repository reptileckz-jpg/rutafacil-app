/* 86 · 158-159 · un gasto con foto negra manda UN solo URGENTE; la foto negra de la revisión de la mañana avisa al dueño */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>new Promise(res=>{var c=document.createElement('canvas');c.width=c.height=40;var x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,40,40);var negra=c.toDataURL();
 S.role='rep';S.salida.ok=true;S.tab.rep='ruta';S.avPrecio=[];S.gch=[];render();
 S.gch.push({tipo:'Otro',m:120,nota:'refacción de la llanta',foto:negra,h:'10:00'});u79Revisa();render();u79Revisa();render();
 setTimeout(()=>{render();res(S.avPrecio.filter(a=>/120/.test(a)))},600)}));
ok(r.filter(a=>/^URGENTE/.test(a)).length===1&&/negra/.test(r.join(' ')),'un gasto de $120 con foto negra: un solo URGENTE que dice lo de la foto',r);
r=await p.evaluate(()=>new Promise(res=>{var c=document.createElement('canvas');c.width=c.height=40;var x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,40,40);c.toBlob(bl=>{var f=new File([bl],'f.png',{type:'image/png'});var i=document.createElement('input');i.type='file';document.body.appendChild(i);var dt=new DataTransfer();dt.items.add(f);i.files=dt.files;S.role='rep';S.avPrecio=[];i.dispatchEvent(new Event('change',{bubbles:true}));setTimeout(()=>res(S.avPrecio.slice()),800)})}));
ok(r.some(a=>/^URGENTE:.*foto negra hoy/.test(a)),'foto negra de la revisión de la mañana: al dueño le llega URGENTE',r);
r=await p.evaluate(()=>new Promise(res=>{var c=document.createElement('canvas');c.width=c.height=40;var x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,40,40);c.toBlob(bl=>{S.avPrecio=[];S.fn86=null;var mk=(txt)=>{var d=document.createElement('label');d.textContent=txt;var i=document.createElement('input');i.type='file';d.appendChild(i);document.body.appendChild(d);var dt=new DataTransfer();dt.items.add(new File([bl],'f.png',{type:'image/png'}));i.files=dt.files;i.dispatchEvent(new Event('change',{bubbles:true}))};mk('Frente');setTimeout(()=>{mk('Atrás');setTimeout(()=>res(S.avPrecio.slice()),800)},300)})}));
ok(r.length===1&&/2 fotos negras/.test(r[0])&&/frente, atrás/.test(r[0])&&!/cxF|\d{4}-\d\d-\d\d/.test(r[0]),'dos fotos negras: un solo URGENTE con sus nombres y sin códigos',r);
r=await p.evaluate(()=>{S.avPrecio=[];S.fn86=null;var d=document.createElement('div');d.dataset.k='gch';var i=document.createElement('input');d.appendChild(i);document.body.appendChild(d);fn86Av(i,'gch');return S.avPrecio.length});
ok(r===0,'la foto del gasto no manda el aviso de foto negra de revisión (ya va en el del gasto)',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
