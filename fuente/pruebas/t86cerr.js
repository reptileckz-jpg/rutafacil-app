/* 86 · cliente "Cerrado" pasa a mañana aunque la lista del cierre venga vacía (dos vueltas) */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);
let r=await p.evaluate(()=>{var a=S.cli[0].id,b=S.cli[1].id;var r={salida:{ok:true},log:[{id:'x',c:b,R:1,total:450}],cierre:{sent:true},pendManana:[],stops:[{c:a,done:true,nov:'Cerrado',man:true},{c:b,done:true}]};
 var L=pendDe81(r);r.pendManana=[b];var L2=pendDe81(r);return {a,b,L,L2}});
ok(r.L.indexOf(r.a)>-1&&r.L.indexOf(r.b)<0,'el cliente Cerrado pasa a mañana; el que sí se le vendió no',r);
ok(r.L2.indexOf(r.a)>-1&&r.L2.indexOf(r.b)<0,'también si la lista guardada era de la otra vuelta',r);
ok(!errs.length,'sin errores',errs);console.log(nOK+' OK · '+nF+' FAIL');await b.close()})();
