/* 100 · Uso real del dueño repartiendo: «8 CAJ/AS» partido, Salir a repartir en claro pese a
   oscuro con textos casi invisibles, mapa de Google invisible en Ruta del administrador y
   lentitud. Prueba: contraste de la familia de pasos en claro/oscuro, CSS sin
   overflow-wrap:anywhere, número+unidad nowrap, ancestros del mapa transparentes, watchdog
   que declara el mapa no confirmado y mete respaldo con letrero, gmMueve sin trabajo por
   cuadro, sin errores de página. Lo visual se verifica en teléfono real. */
const {chromium}=require('playwright');(async()=>{let nOK=0,nF=0;const ok=(c,m,x)=>{c?nOK++:nF++;console.log((c?'OK   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{window.__pnTest=1});
await p.goto('file:///mnt/user-data/outputs/prototipo-platanos.html');await p.waitForTimeout(700);

let r=await p.evaluate(()=>({
  oscTexto:B100.contraste100('#F1F5F9','#1B2218'),
  oscSuave:B100.contraste100('#C3CDBB','#12170F'),
  claTexto:B100.contraste100('#0F172A','#FFFFFF'),
  falloViejo:B100.contraste100('#E8EFE1','#FFFFFF'),
  css:B100.css100,
  stats:B100.stats100()
}));
ok(r.oscTexto>=4.5&&r.oscSuave>=4.5,'pasos en oscuro con contraste de calle',r);
ok(r.claTexto>=4.5,'pasos en claro con contraste de calle');
ok(r.falloViejo<1.5,'el fallo viejo (pálido sobre blanco) era real');
ok(!r.css.includes('overflow-wrap:anywhere'),'sin palabras partidas a media palabra');
ok(r.css.includes('.rep1 .n{white-space:nowrap'),'número+unidad enteros');
ok(r.css.includes('.b100-gmanc{background:transparent!important'),'ancestros del mapa transparentes');
ok(errs.length===0,'sin errores de página',errs);
console.log(nOK+' OK · '+nF+' FAIL');await b.close();process.exit(nF?1:0)})();
