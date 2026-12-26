/* 86 · 176 · el tanque con el que regresa el viaje queda para la salida del otro día */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
const r=await p.evaluate(()=>{var ch=S.choferes.filter(z=>z.puesto==='chofer')[0];S.role='rep';S.chofHoy=ch.id;var c=S.cargas[0];var vid=S.veh[1].id;
 S.tank76={};S.tank76[String(vid)]={t:'3/4',f:'2000-01-01',ch:ch.id};
 S.vw={quien:ch.id,k:'reg',veh:vid,tank:'3/4',tankReg:'1/2',cid:c.id,efe:'0',regEfe:'0',comida:'',gx:[],recs:[],comb:{total:''},par:[]};
 var o=window._vwA86;window._vwA86=function(){S.vw.k='fin';return true};vwAvanzar();window._vwA86=o;return S.tank76[String(vid)]});
ok(r&&r.t==='1/2','queda que regresó en 1/2',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
