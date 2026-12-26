/* 86 · gasto del chofer avisa; foto negra = URGENTE */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>new Promise(res=>{var c=document.createElement('canvas');c.width=c.height=40;var x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,40,40);var negra=c.toDataURL();x.fillStyle='#fff';x.fillRect(0,0,40,40);var blanca=c.toDataURL();
 S.role='rep';S.salida.ok=true;S.gch=[{tipo:'Comida',m:150,nota:'comida en la fonda del camino',foto:negra,h:'10:00'},{tipo:'Caseta',m:90,nota:'caseta de la autopista',foto:blanca,h:'11:00'}];S.avPrecio=[];u79Revisa();
 setTimeout(()=>{res({av:S.avPrecio.slice()})},400)}));
ok(r.av.some(a=>/^URGENTE:.*Comida.*negra/.test(a))&&r.av.some(a=>/Caseta/.test(a))&&r.av.filter(a=>/Comida/.test(a)).length===1,'cada gasto avisa y la foto negra es URGENTE',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
