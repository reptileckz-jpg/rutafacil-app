/* 86 · revisiones al llegar la nube: cierre del dueño sin recibir y descuento de taras */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(async()=>{S.role='admin';S.encOn=false;render();var ay=iso(new Date(TODAY.getTime()-864e5));
 /* la marca del día ya está puesta (corrió antes de la nube) y luego llega el historial */
 S.atrC85=iso(TODAY)+'admin';S.rutasHist=S.rutasHist||[];S.rutasHist.push({f:ay,ch:ADM85,log:[],res:{efectivo:280,total:280},enviado:true,cierreReg82:null});
 await new Promise(r=>setTimeout(r,3200));render();var L=atrasLista93().filter(x=>+x.id===+ADM85&&x.f===ay);
 /* taras: el cliente quedó marcado pero el descuento no está */
 var ch=S.choferes.filter(c=>c.puesto==='chofer')[0].id,c=S.cli.find(x=>+x.chofer===+ch)||S.cli[0];c.chofer=ch;c.vac=2;c.vacDesde=iso(new Date(TODAY.getTime()-40*864e5));c.tarDesc72=c.vacDesde;S.faltantes=S.faltantes.filter(x=>x.tar72!==c.id);
 await new Promise(r=>setTimeout(r,3200));render();var fa=S.faltantes.filter(x=>x.tar72===c.id).length;await new Promise(r=>setTimeout(r,3200));render();var fa2=S.faltantes.filter(x=>x.tar72===c.id).length;
 return {n:L.length,ef:L[0]&&L[0].ef,fa,fa2}});
ok(r.n===1&&r.ef===280,'el cierre del dueño sale aunque la marca del día ya estuviera',r);ok(r.fa===1&&r.fa2===1,'el descuento de taras se anota una sola vez',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
