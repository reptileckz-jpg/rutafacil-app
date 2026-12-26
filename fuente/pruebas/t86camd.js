/* 86 · 168 · si la pantalla se redibuja con la cámara abierta, la foto del viaje (sin id) llega a la casilla nueva */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const r=await p.evaluate(()=>{var mk=()=>{var d=document.createElement('div');d.innerHTML='<input type="file" accept="image/*" data-vwfoto="sal:Atrás">';document.body.appendChild(d);return d};
 var d1=mk(),i1=d1.querySelector('input');d1.remove();var d2=mk(),i2=d2.querySelector('input');var a=cam73Destino(i1)===i2;
 var d3=document.createElement('div');d3.innerHTML='<input type="file" data-vwfoto="otra">';var i3=d3.querySelector('input');var c=cam73Destino(i3)===i3;return {a,c}});
ok(r.a,'encuentra la casilla nueva por data-vwfoto',r);
ok(r.c,'si no hay otra, regresa la misma',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
