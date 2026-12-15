/* 46 · huella sin trabarse: si el celular no tiene huella guardada no se abre el aviso del sistema, se explica y se entra con el PIN */
const {chromium}=require('playwright');let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
(async()=>{const b=await chromium.launch();const errs=[];const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
await p.addInitScript(()=>{window.__pnTest=1});await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(800);const ev=(f,a)=>p.evaluate(f,a),W=ms=>p.waitForTimeout(ms);
/* celular SIN huella: el sistema nunca contesta si se le pide */
await ev(()=>{window.__hay=false;window.__pide=0;window.Capacitor={Plugins:{RutaNativa:{bioDisponible:()=>Promise.resolve({isAvailable:window.__hay}),bioVerificar:()=>{window.__pide++;return window.__hay?Promise.resolve():new Promise(()=>{})}}}};
 S.tutVisto={admin:true,rep:true};S.popVisto={admin:iso(TODAY)};S.role='rep';S.chofHoy=1;S.pinOk={};S.pins[pinKey()]='1234';localStorage.setItem(bioLlave(pinKey()),'1');pinEntrar();render()});
await W(1200);
let r=await ev(()=>({pide:window.__pide,modal:S.modal&&S.modal.t,bio:bioActiva(pinKey()),pin:!!document.getElementById('pinov'),anim:!!document.getElementById('bioa')}));
ok(r.pide===0&&r.modal==='Este celular no tiene huella'&&!r.anim,'al entrar con la huella activada y sin huella en el celular: no se pide al sistema y se explica',r);
ok(!r.bio&&r.pin,'se quita la huella de este celular y queda el PIN',r);
await ev(()=>{S.modal=null;render()});
/* el PIN sigue funcionando */
await W(100);r=await ev(()=>{var pin=S.pins[pinKey()];for(const d of String(pin)){var x=document.querySelector('#pinov [data-v="'+d+'"]');if(x)x.click()}return !!S.pinOk[pinKey()]});
ok(r,'y entra con su PIN normal',r);
/* Ajustes → Usar mi huella → "Sí, usar mi huella": no se traba */
await ev(()=>{S.modal=null;window.__pide=0;S.px={t:'bio',k:pinKey(),dentro:true,aj:1};render()});await W(200);
await ev(()=>{var b=document.querySelector('[data-act="bioactiva"]');b&&b.click()});await W(800);
r=await ev(()=>({pide:window.__pide,px:!!S.px,ov:!!document.getElementById('pxov'),modal:S.modal&&S.modal.t,bio:bioActiva(pinKey())}));
ok(r.pide===0&&!r.px&&!r.ov&&r.modal==='Este celular no tiene huella'&&!r.bio,'Ajustes → "Sí, usar mi huella" sin huella: se cierra al momento y explica cómo ponerla',r);
/* la pantalla responde */
await ev(()=>{S.modal=null;render()});r=await ev(()=>{S.role='admin';S.pinOk[pinKey()]=true;render();var b=document.querySelector('nav [data-tab="clientes"],[data-tab="clientes"]');if(b)b.click();return !!b&&!document.getElementById('pxov')&&!S.modal});ok(r,'la app sigue respondiendo',r);
/* celular CON huella: se activa normal */
await ev(()=>{window.__hay=true;window.__pide=0;S.px={t:'bio',k:pinKey(),dentro:true,aj:1};render();var b=document.querySelector('[data-act="bioactiva"]');b&&b.click()});await W(500);
r=await ev(()=>({pide:window.__pide,bio:bioActiva(pinKey()),modal:S.modal&&S.modal.t}));
ok(r.pide===1&&r.bio&&!r.modal,'con huella en el celular: se activa normal',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
