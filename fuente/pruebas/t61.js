/* 61 · faltante del corte de venta local queda en faltantes a nombre del vendedor */
const {chromium}=require('playwright');let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
(async()=>{const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:412,height:900}})).newPage();p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
await p.addInitScript(()=>{window.__pnTest=1;window.__hora93=9});await p.goto('file:///mnt/user-data/outputs/platanos-primera-vez.html');await p.waitForTimeout(800);
let r=await p.evaluate(()=>{var U=S.setup;U.veh=[{n:'Camioneta Uno',pl:'AAA1',plEdo:'Baja California',comb:'Gasolina',img:0,odo:1000}];U.per=[{n:'Danu',puesto:'chofer',tel:'1'},{n:'Lupita',puesto:'local',tel:'2'}];
 U.cli=[{n:'C1',a:'x',tel:'1',dias:[0,1,2,3,4,5,6],cred:0,vac:0,ch:'0'}];U.prov=[];S.precio.R=275;S.precio.M=20;suAplicar();_pin.modo=null;S.role='admin';render();
 var v=S.choferes.filter(c=>c.puesto==='local')[0];S.vlCorte={tot:200,n:1,rec:null};S.vlCorteRec='150';var n0=(S.faltantes||[]).length,c0=(S.cobros||[]).length;
 var b=document.createElement('button');b.dataset.act='vlcorterec';document.body.appendChild(b);b.click();b.remove();
 return new Promise(res=>setTimeout(()=>{var f=S.faltantes.slice(n0);res({v:v&&v.id,f,cob:S.cobros.length-c0,rec:S.vlCorte.rec})},60))});
ok(r.rec===150&&r.cob===1,'el corte se recibe igual (entra $150 a la caja)',r);
ok(r.f.length===1&&r.f[0].m===50&&+r.f[0].ch===+r.v&&r.f[0].desc,'el faltante de $50 queda a nombre del vendedor',r);
r=await p.evaluate(()=>{var n0=S.faltantes.length;S.vlCorte={tot:100,n:1,rec:null};S.vlCorteRec='100';var b=document.createElement('button');b.dataset.act='vlcorterec';document.body.appendChild(b);b.click();b.remove();
 return new Promise(res=>setTimeout(()=>res(S.faltantes.length-n0),60))});
ok(r===0,'si cuadra, no hay faltante',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
