/* 84 · encargado: no hace retiro del dueño, sin permiso de viajes no abre viajes, sin permiso de precio no cambia venta local */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{var e=S.choferes.filter(c=>c.puesto==='chofer')[0];S.role='admin';S.enc={ch:e.id,desde:iso(TODAY),hasta:iso(TODAY),p:{cierres:true}};S.encOn=true;
 var c0=cajaEsp();S.gsheet={tipo:'Retiro del dueño',monto:'100',nota:'',pago:'Efectivo de caja',i:null};var bt=document.createElement('button');bt.dataset.act='gsave';document.body.appendChild(bt);bt.click();var c1=cajaEsp();
 var n0=(S.vws||[]).length;var b2=document.createElement('button');b2.dataset.act='vwnew';document.body.appendChild(b2);b2.click();
 var p0=S.vlProd[0].p;var i=document.createElement('input');i.dataset.bind='vlProd.0.p';i.value='5';document.body.appendChild(i);i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}));
 return {dc:r2(c0-c1),vw:(S.vws||[]).length-n0,p0,p1:S.vlProd[0].p}});
ok(r.dc===0,'no puede hacer un retiro del dueño',r);
ok(r.vw===0,'sin permiso de viajes no abre uno nuevo',r);
ok(String(r.p0)===String(r.p1),'sin permiso de precio no cambia la venta local',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
