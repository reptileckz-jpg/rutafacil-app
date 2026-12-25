/* Los cambios de texto que se le hacen a la base (antes: patch39.py + ql.py). Cada uno: ["R", lo que había, lo nuevo, cuántas veces debe estar]
   o ["LIB"] = aquí se mete la librería (todas las capas, en el orden de capas/orden.json). Si un cambio no encuentra su texto, el armado se DETIENE.
   La versión de la app (APP_VER) está aquí. */
export default [
[
"R",
"Control de reparto · v3.8",
"Control de reparto · v'+APP_VER+'",
1
],
[
"R",
"<title>Prototipo Plátanos</title>",
"<meta charset=\"utf-8\">\n<title>Prototipo Plátanos</title>",
1
],
[
"R",
"APP_VER='3.8'",
"APP_VER='10.31'",
1
],
[
"R",
"<div class=\"field\" style=\"border:0\"><label for=\"vlp'+i+'\">Producto</label><select id=\"vlp'+i+'\" data-bind=\"vl.lin.'+i+'.p\" style=\"width:170px\">'+S.vlProd.map(function(p){return '<option value=\"'+esc(p.n)+'\"'+(p.n===l.p?' selected':'')+'>'+esc(p.n)+' · '+money(num(p.p))+'/'+(p.u==='caja'?'caja':'kg')+'</option>'}).join('')+'</select></div>'",
"'+vlProdBtns(l,i)",
1
],
[
"R",
"+(S.salida.ok?velDemoBtn(vehHoy()):'')+stockCard()",
"+stockCard()",
1
],
[
"R",
"<button class=\"btn sec\" data-act=\"llamada\"'+(S.stops.some(function(s){return s.call})?' disabled':'')+'>Simular llamada de un cliente</button>';",
"';",
1
],
[
"R",
"if(ok&&!S.cierre.sent)h+=extraCard()+gchCard()+recargaCard();\n if(ok)h+=revResumen();",
"if(ok&&!S.cierre.sent)h+=extraCard();\n if(ok)h+=revResumen()+corrListaHTML();if(MODO!=='vacio')h+=demoRutaHTML();",
1
],
[
"R",
"gas=1850+addedG()+cargaTr()",
"gas=gHoy()+(S.cierre.sent?0:gchTot()+recTot())",
1
],
[
"R",
"'k-out '+(gas>0.5?'c-r':'c-g')",
"'k-out '+(gas>gastoUsual()*1.3?'c-o':'c-n')",
1
],
[
"R",
"Se actualiza con lo cobrado en las entregas, con los gastos y con lo que pagues en cada carga (fruta y transporte).</div>';",
"Sube cuando recibes el efectivo del chofer al cerrar, con los abonos que registras y con la venta local; baja con los gastos y con lo que pagues en cada carga.</div>'+(conChofer()>0.5?'<div class=\"lbl\" style=\"margin-top:4px\"><b>'+money(conChofer())+'</b> los trae '+esc(chofN(S.chofHoy))+' y todavía no los entrega: no cuentan en la caja.</div>':'');",
1
],
[
"R",
"'Paso '+(i+1)+' de '+L.length+' · '",
"vwEtapaTxt(L,i)+' · '",
1
],
[
"R",
"<span style=\"font-size:30px\">'+x[1]+'</span>'",
"'+(x[0]==='O'?'<span style=\"font-size:30px\">'+x[1]+'</span>':'<img src=\"'+IMG.pl+'\" alt=\"\">')",
1
],
[
"R",
"rw('Ventas del día<br>",
"rw('Vendiste hoy<br>",
1
],
[
"R",
"<b>Entregas</b>",
"<b>Debes entregar</b>",
1
],
[
"R",
"st('Vr','De esas, cuántas vienen rotas',1)",
"numStep('d.Vr','De esas, cuántas vienen rotas',d.Vr||0,'dVr')",
1
],
[
"R",
"rw('En el camión',w.cam)",
"rw('En el camión',w.cam+(w.camV?' llenas · '+w.camV+' vacías':''))",
1
],
[
"R",
"var vals={};Array.prototype.forEach.call(document.querySelectorAll('main input[id]')",
"var vals={};Array.prototype.forEach.call(document.querySelectorAll('main input[id], #fiov input[id], #cmov input[id], #vwov input[id], #ajov input[id]')",
1
],
[
"R",
"var qn=adm?'Administrador':",
"var qn=adm?adminNom():",
1
],
[
"R",
"cx.cred+=mx;cx.vac=0;",
"cx.cred+=mx;if(cx.cred>0.005&&!cx.credDesde)cx.credDesde=iso(TODAY);cx.vac=0;",
1
],
[
"R",
"if(adm){S.inv.maduras-=tR;",
"if(adm){S.inv.maduras-=tR;S.inv.vacias+=tR;",
1
],
[
"R",
"ti.est='ok';S.inv.maduras-=ti.R;",
"ti.est='ok';S.inv.maduras-=ti.R;S.inv.vacias+=ti.R;",
1
],
[
"R",
"S.vlCajasAb+=cajas;S.inv.maduras-=cajas;",
"S.vlCajasAb+=cajas;S.inv.maduras-=cajas;S.inv.vacias+=cajas;",
1
],
[
"LIB"
],
[
"R",
"+(num(v.llInt)?rw('Llantas',(num(v.llLast)+num(v.llInt)-num(v.odo))+' km restantes'",
"+(num(v.llInt)?rw('Llantas',kmAprox(num(v.llLast)+num(v.llInt)-num(v.odo),v)",
1
],
[
"R",
"+(num(v.frInt)?rw('Frenos',(num(v.frLast)+num(v.frInt)-num(v.odo))+' km restantes'",
"+(num(v.frInt)?rw('Frenos',kmAprox(num(v.frLast)+num(v.frInt)-num(v.odo),v)",
1
],
[
"R",
"function modalHTML(){var m=S.modal;if(!m)return '';return '<div style=\"position:fixed;inset:0;z-index:80;",
"function modalHTML(){var m=S.modal;if(!m)return '';return '<div style=\"position:fixed;inset:0;z-index:88;",
1
],
[
"R",
"+(S.confirm?'<div style=\"position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:75;",
"+(S.confirm?'<div style=\"position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:87;",
1
],
[
"R",
"var TODAY=new Date('2026-10-28T12:00:00');",
"var TODAY=(window.PN_MODO==='vacio')?(function(){var d=new Date();d.setHours(12,0,0,0);return d})():new Date('2026-10-28T12:00:00');",
1
],
[
"R",
"[['efe','Recibí '+money(num(v.efe))+' para gastos']].concat(v.par.some(function(p){return p.t==='M'})?",
"[['efe','Recibí '+money(num(v.efe))+' para gastos']].concat(v.par.some(function(p){return p.t==='M'&&(num(p.plan)>0||!v.asignado)})?",
1
],
[
"R",
"if(k==='fotos'){vwCrearCarga();v.started=true;S.inv.vacias-=Math.min(S.inv.vacias,num(v.vacias));",
"if(k==='fotos'){vwCrearCarga();v.started=true;var _sv=Math.min(S.inv.vacias,num(v.vacias));S.inv.vacias-=_sv;var _cg=cargaById(v.cid);if(_cg)_cg.vacEnv=num(_cg.vacEnv)+_sv;",
1
],
[
"R",
"if(falt)S.cajasMov.push({t:'Viaje: '+(v.motivo||'diferencia'),f:iso(TODAY),n:-falt});",
"if(falt)S.cajasMov.push({t:'Viaje: '+(v.motivo||'diferencia'),f:iso(TODAY),n:-falt});if(tu)S.cajasMov.push({t:'Viaje: regresaron cajas que estaban con el proveedor',f:iso(TODAY),n:tu});",
1
],
[
"R",
"if(inspFallas(io).length&&!io.ok){io.preg=true;return true}",
"if(inspFallas(io).length&&!io.ok){io.preg=true;setTimeout(render,0);return false}",
1
],
[
"R",
"<div class=\"lbl\">En el APK te llega cada lunes como notificación.</div>",
"",
2
],
[
"R",
"<div class=\"lbl\">Se guarda en este aparato. En iPhone el navegador no permite vibrar.</div>",
"<div class=\"lbl\">Se guarda en este celular.</div>",
2
],
[
"R",
"toast('En la demo no se puede descargar. En el APK se genera el Excel con todas las hojas.')",
"xlsExportar()",
1
],
[
"R",
"rw('Respaldo automático en la nube','diario · último hoy 3:00 a.m.')",
"rw('Guardado en la nube','al momento, cada cambio')",
1
],
[
"R",
"toast('Aquí no se puede dictar; en el APK sí')",
"toast('Para dictar, toca el micrófono de tu teclado')",
1
],
[
"R",
"<span class=\"lbl\">En el APK aquí se pide usuario y contraseña.</span>",
"",
1
],
[
"R",
"<button class=\"btn sec\" style=\"flex:1\" data-act=\"asidictar\">🎤 Dictar</button>",
"",
1
],
[
"R",
"Este navegador no deja compartir imágenes. Abajo está la imagen: mantenla presionada para compartirla. En el APK se manda directo al WhatsApp del cliente.",
"No se pudo abrir WhatsApp. Usa \"Guardar imagen\" y mándala desde WhatsApp.",
1
],
[
"R",
"<div class=\"lbl\">Este navegador no deja compartir imágenes directo: mantén presionada la imagen para mandarla por WhatsApp. En el APK se manda directo al chat del proveedor.</div>",
"<div class=\"lbl\">No se pudo abrir WhatsApp. Usa \"Guardar imagen\" y mándala desde WhatsApp.</div><button class=\"btn sm sec\" style=\"margin-top:6px\" data-act=\"imgguarda\">Guardar imagen</button>",
1
],
[
"R",
"if(fu.km>0&&fu.l>0.5){vh.hist.push({d:'2026-10-28',km:fu.km,l:fu.l});fu.hist=1}",
"if(fu.km>0&&fu.l>0.5){vh.hist.push({d:iso(TODAY),km:fu.km,l:fu.l});fu.hist=1}",
1
],
[
"R",
"function cfBlank(){return{otros:[],prov:'',fecha:'2026-10-28',",
"function cfBlank(){return{otros:[],prov:'',fecha:iso(TODAY),",
1
],
[
"R",
"fecha:cf.fecha||'2026-10-28',prov:cf.prov.trim",
"fecha:cf.fecha||iso(TODAY),prov:cf.prov.trim",
1
],
[
"R",
"<b>El administrador cambió tu ruta</b>'+av.map(function(x){return '<div style=\"font-size:14px;margin-top:4px\">'+esc(x)+'</div>'}).join('')",
"<b>'+rutaAvTit(av)+'</b>'+(av.length>1?'<div class=\"lbl\">Lo más nuevo va primero.</div>':'')+av.slice().reverse().slice(0,8).map(function(x){return '<div style=\"font-size:15px;margin-top:4px\">'+esc(avPedTxt(x))+'</div>'}).join('')+(av.length>8?'<div class=\"lbl\" style=\"margin-top:4px\">y '+(av.length-8)+' avisos más viejos</div>':'')",
1
],
[
"R",
"<div class=\"lbl\" style=\"margin-top:4px\">Temperatura afuera: '+S.clima.t+' °C, '+esc(S.clima.txt)+' (automático)</div>'",
"'+(MODO==='vacio'?'<div class=\"lbl\" style=\"margin-top:4px\">Si sabes la temperatura de la bodega, ponla abajo; si no, se calcula con '+S.clima.t+' °C.</div>':'<div class=\"lbl\" style=\"margin-top:4px\">Temperatura afuera: '+S.clima.t+' °C, '+esc(S.clima.txt)+' (automático)</div>')+''",
1
],
[
"R",
"cx.fillText(new Date().toLocaleString('es-MX')+' · '+vehHoy().pl,6,h-7);",
"cx.fillText(new Date().toLocaleString('es-MX')+' · '+vehHoy().pl+(typeof quienFoto73==='function'?' · '+quienFoto73():''),6,h-7);",
1
],
[
"R",
"return c?cC(c).costoCaja:190}",
"return c?cC(c).costoCaja:costoIni96('R')}",
1
],
[
"R",
"return c?cC(c).costoKgM:14}",
"return c?cC(c).costoKgM:costoIni96('M')}",
1
],
[
"R",
"cuesta '+money(costoCajaAct())+'",
"cuesta '+(costoCajaAct()?money(costoCajaAct()):'—')+'",
1
],
[
"R",
"cuesta '+money(costoKgMAct())+'",
"cuesta '+(costoKgMAct()?money(costoKgMAct()):'—')+'",
1
],
[
"R",
"cfield(c,'kgR','Kilos de roatán comprados')+cfield(c,'pR','Precio al que compraste el kilo de roatán $')+cfield(c,'cajas','Cajas que se llenaron')+cfield(c,'kgM','Kilos de macho')+cfield(c,'pM','Precio al que compraste el kilo de macho $'):'')",
"(c.kgR||c.cajas||c.provR||!(c.kgM||c.provM)?cfield(c,'kgR','Kilos de roatán comprados')+cfield(c,'pR','Precio al que compraste el kilo de roatán $')+cfield(c,'cajas','Cajas que se llenaron'):'')+(c.kgM||c.provM||!(c.kgR||c.cajas||c.provR)?cfield(c,'kgM','Kilos de macho')+cfield(c,'pM','Precio al que compraste el kilo de macho $'):''):'')",
1
],
[
"R",
"S.nota={tel:c.tel||'',folio:S.log.length,",
"S.nota={tel:c.tel||'',folio:folioNota107(),",
1
],
[
"R",
"'Nota de remisión No. '+('000'+n.folio).slice(-4)",
"'Nota de remisión No. '+folioTxt107(n.folio)",
1
],
[
"R",
"+(c.kgM&&(c.cajas||c.kgR)?'<div class=\"card\" style=\"padding:10px 12px\">'+trChips('c',c.trMode||'kilos',c.id)+'</div>':'');",
"+(frutas111(c).length>1?'<div class=\"card\" style=\"padding:10px 12px\">'+trChips('c',c.trMode||'kilos',c.id)+'</div>':'');",
1
],
[
"R",
"+(c.kgM&&(c.cajas||c.kgR)?trChips('c',c.trMode||'kilos',c.id):'')",
"+trChips('c',c.trMode||'kilos',c.id)",
1
],
[
"R",
"trR=c.trMode==='R'?(c.kgR||c.cajas?tr:0):(c.trMode==='M'?0:(kg?tr*c.kgR/kg:0)),trM=c.trMode==='M'?(c.kgM?tr:0):(c.trMode==='R'?0:(kg?tr*c.kgM/kg:0));",
"trR=c.trMode==='R'?(c.kgR||c.cajas?tr:0):(c.trMode==='M'||c.trMode==='O'?0:(kg?tr*c.kgR/kg:0)),trM=c.trMode==='M'?(c.kgM?tr:0):(c.trMode==='R'||c.trMode==='O'?0:(kg?tr*c.kgM/kg:0));",
1
],
[
"R",
"t=c.trMode&&c.trMode!=='kilos'?0:(kg?tr*kx/kg:0)",
"t=c.trMode==='O'?(kgO?tr*kx/kgO:0):(c.trMode&&c.trMode!=='kilos'?0:(kg?tr*kx/kg:0))",
1
],
[
"R",
" var k=0;\n S.stops.forEach(function(s,i){var c=cl(s.c),e=E[i],n=s.done?'':++k;",
" var k=0,hv112='',nv112=0,h0112=null;\n S.stops.forEach(function(s,i){if(s.done){h0112=h;h=''}var c=cl(s.c),e=E[i],n=s.done?'':++k;",
1
],
[
"R",
"(i===ni?'Entregar':'Ir aquí')+'</button>')+'</div>'});",
"(i===ni?'Entregar':'Ir aquí')+'</button>')+'</div>';if(s.done){hv112+=h;h=h0112;nv112++}});if(nv112)h+='<details data-k=\"vis112\"'+(S.dOpen.vis112?' open':'')+' style=\"border-top:1px solid var(--line)\"><summary style=\"min-height:56px;display:flex;align-items:center;gap:8px;font-weight:800;font-size:16px;cursor:pointer\">✓ Ya visitados ('+nv112+')<span class=\"lbl\" style=\"margin-left:auto\">'+(S.dOpen.vis112?'ocultar':'ver')+'</span></summary>'+hv112+'</details>';",
1
],
[
"R",
"function entBarTxt(){var k=entregaCalc();",
"function entBarTxt(){return entBar115();var k=entregaCalc();",
1
],
[
"R",
"+'<div class=\"entbar\"><span id=\"entbt\">'+entBarTxt()+'</span>",
"+'<div class=\"entbar\"><div id=\"entdesg\" style=\"position:absolute;left:0;right:0;bottom:calc(100% + 6px)\">'+entDesg115()+'</div><span id=\"entbt\">'+entBarTxt()+'</span>",
1
],
[
"R",
"var bt=$('entbt');if(bt)bt.innerHTML=entBarTxt()}",
"var bt=$('entbt');if(bt)bt.innerHTML=entBarTxt();var dg=$('entdesg');if(dg)dg.innerHTML=entDesg115();var vs=$('vac115');if(vs&&S.d){var kk=entregaCalc();if(kk.c)vs.outerHTML=vacSaldo115(kk.c,S.d,kk)||'<div id=\"vac115\"></div>'}}",
1
],
[
"R",
"+[200,500,1000].map(function(b){return '<button data-act=\"entcon\"",
"+bill115(k.efectivo).map(function(b){return '<button data-act=\"entcon\"",
1
],
[
"R",
"h+='<div class=\"card\"><b style=\"font-size:18px\">Cobro</b>'",
"h+='<div class=\"card\"><b style=\"font-size:18px\">Cobro</b><div style=\"font-size:16px;margin-top:2px\">Esta entrega: <b>'+money(k.total)+'</b></div>'",
1
],
[
"R",
"+(c.cred>0?'<div class=\"field\"><label for=\"abono\">Abona a deuda anterior $</label>",
"+(c.cred>0?'<div style=\"border-top:1px solid var(--line);margin-top:10px;padding-top:8px\"><b style=\"font-size:17px\">Lo que ya debía: '+money(c.cred)+'</b>'+abonoBtns115(c)+'</div><div class=\"field\"><label for=\"abono\">Abona a deuda anterior $</label>",
1
],
[
"R",
"(c.vac>0?'<div class=\"lbl\">Debe '+c.vac+'. Pídeselas, pero si no las tiene, entrégale de todos modos.</div>':'')+'</div>';",
"(c.vac>0?'<div class=\"lbl\">Debe '+c.vac+'. Pídeselas, pero si no las tiene, entrégale de todos modos.</div>':'')+vacSaldo115(c,d,k)+'</div>';",
1
],
[
"R",
"function horTxt(c){return c.hCi?'Recibe de '+c.hAb+' a '+c.hCi:'Sin horario registrado'}",
"function horTxt(c){return c.hCi?'Recibe '+horRango117(c):'Sin horario registrado'}",
1
],
[
"R",
"Llegarías después de que cierra ('+c.hCi+'). Llama",
"Llegarías después de que cierra ('+horaTxt117(c.hCi)+'). Llama",
1
],
[
"R",
"(c.hCi?' · recibe '+c.hAb+'–'+c.hCi:'')",
"(c.hCi?' · recibe '+horRango117(c):'')",
1
],
[
"R",
"'<div class=\"neg\" style=\"font-size:13px;font-weight:600\">Cierra '+c.hCi+' y llegarías",
"'<div class=\"neg\" style=\"font-size:13px;font-weight:600\">Cierra a las '+horaTxt117(c.hCi)+' y llegarías",
1
],
[
"R",
"Math.min(1,640/Math.max(im.width,im.height))",
"Math.min(1,FOTO_PX119/Math.max(im.width,im.height))",
11
],
[
"R",
"Math.min(1,720/Math.max(im.width,im.height))",
"Math.min(1,FOTO_PX119/Math.max(im.width,im.height))",
3
],
[
"R",
"toDataURL('image/jpeg',0.7)",
"toDataURL('image/jpeg',FOTO_Q119)",
10
],
[
"R",
"toDataURL('image/jpeg',0.72)",
"toDataURL('image/jpeg',FOTO_Q119)",
1
],
[
"R",
"toDataURL('image/jpeg',0.75)",
"toDataURL('image/jpeg',FOTO_Q119)",
4
],
[
"R",
"var m=480,r=Math.min(1,m/Math.max(im.width,im.height))",
"var m=FOTO_PX119,r=Math.min(1,m/Math.max(im.width,im.height))",
1
],
[
"R",
"cx.fillStyle='rgba(0,0,0,.6)';cx.fillRect(0,h-22,w,22);cx.fillStyle='#fff';cx.font='13px sans-serif';",
"var sh=Math.max(22,Math.round(w*22/480));cx.fillStyle='rgba(0,0,0,.6)';cx.fillRect(0,h-sh,w,sh);cx.fillStyle='#fff';cx.font=Math.round(sh*0.6)+'px sans-serif';",
1
],
[
"R",
"quienFoto73():''),6,h-7);",
"quienFoto73():''),Math.round(sh*0.3),h-Math.round(sh*0.3));",
1
],
[
"R",
"var av=avisos(),ing=9800+logCash()+cobAdm(),",
"var av=avisos(),ing=ingDia120(iso(TODAY)).tot,",
1
],
[
"R",
"gas=gHoy()+(S.cierre.sent?0:gchTot()+recTot())",
"gas=gasDia120(iso(TODAY)).tot",
1
],
[
"R",
"function gHoy(){return 1850+addedGAll()+cargaTr()}",
"function gHoy(){return gasDia120(iso(TODAY)).tot}",
1
],
[
"R",
"if(k==='ingresos')b='<b>Ingresos</b>'+rw('Hoy',money(ing))+rw('Venta en ruta (cobrado)',money(logCash()))+rw('Venta local',money(sum(S.vlVentas,function(x){return x.tot}))+(S.vlCorte&&S.vlCorte.rec!=null?'':' <span class=\"lbl\">(entra a caja con el corte)</span>'))+rw('Esta semana',money(ingDesde(mondayIso(TODAY))+ing))+rw('Este mes',money(ingDesde(iso(TODAY).slice(0,8)+'01')+ing));",
"if(k==='ingresos')b=ingPanel120();",
1
],
[
"R",
"if(k==='gastos')b='<b>Gastos</b>'+rw('Hoy',money(gas))+rw('Esta semana',money(7300+addedG()+cargaTr()))+rw('Este mes',money(29800+addedG()+cargaTr()));",
"if(k==='gastos')b=gasPanel120();",
1
],
[
"R",
"rw('Reparto y otros',money(1850+addedG()))+S.gastos.map(function(x){return rw(esc(x.t)+(x.n?' · '+esc(x.n):''),money(x.m))}).join('')+rw('Gastos de cargas',money(cargaTr()))",
"gasLista120(iso(TODAY))",
1
],
[
"R",
"S.gastos.push({t:'Verificación',m:493,n:vo.n,",
"var vm120=verifCosto120(vo);if(vm120==null)return;S.gastos.push({t:'Verificación',m:vm120,n:vo.n,",
1
],
[
"R",
"function persDemo(s){var D={1:{",
"function persDemo(s){var D=window.PN_MODO==='vacio'?{}:{1:{",
1
],
[
"R",
" if(!s._v38){s._v38=1;",
" if(window.PN_MODO==='vacio')s._v38=1;if(!s._v38){s._v38=1;",
1
],
[
"R",
" S.cierresPrev.forEach(function(x){h+='<div class=\"card\" style=\"padding:10px 14px\"><span class=\"lbl\">Cierre '+x.n+' de '+esc(chofN(S.chofHoy))+' entregado</span></div>'});",
" h+=cierresHoy120HTML();",
1
],
[
"R",
"mb=full[0],mw=full[full.length-1];\n  h+='<div class=\"card\"><b>Comparación rápida entre meses</b>",
"mb=full[0],mw=full[full.length-1];\n  if(mb)h+='<div class=\"card\"><b>Comparación rápida entre meses</b>",
1
],
[
"R",
"var a=sc[k].slice().sort(function(x,y){return x.p-y.p}),lo=a[0],hi=a[a.length-1],ult=sc[k].slice().sort(function(x,y){return x.d<y.d?1:-1})[0];\n   return '<div",
"var a=sc[k].slice().sort(function(x,y){return x.p-y.p}),lo=a[0],hi=a[a.length-1],ult=sc[k].slice().sort(function(x,y){return x.d<y.d?1:-1})[0];if(!lo)return '';\n   return '<div",
1
],
[
"R",
"function cajasDonde(){var I=S.inv,cli=sum(S.cli.filter(function(c){return !c.oculto}),function(c){return c.vac}),pv=sum(S.cargas.filter(function(c){return c.est==='Por llegar'}),function(c){return c.vacEnv||0}),llenas=I.verdes+madR()+I.maduras;\n return{vac:I.vacias,llenas:llenas,cam:I.reparto,cli:cli,pv:pv,tot:I.vacias+llenas+I.reparto+cli+pv}}",
"function cajasDonde(){var I=S.inv,cli=sum(S.cli.filter(function(c){return !c.oculto}),function(c){return num(c.vac)}),pv=sum(S.cargas.filter(function(c){return c.est==='Por llegar'}),function(c){return num(c.vacEnv)}),llenas=num(I.verdes)+num(madR())+num(I.maduras);\n /* 120 · con num(): un número guardado como texto o vacío ya no rompe la suma (\"Total —\") */\n return{vac:num(I.vacias),llenas:llenas,cam:num(I.reparto),cli:cli,pv:pv,tot:num(I.vacias)+llenas+num(I.reparto)+cli+pv}}",
1
],
[
"R",
"S.avPrecio.push(chofN(S.chofHoy)+' empezó un segundo cierre');toast('Empiezas un segundo cierre. Carga lo que vas a llevar')",
"var nC120=partesDe120(S.rutaDia80||iso(TODAY),+S.chofHoy).length+1;S.avPrecio.push(chofN(S.chofHoy)+' empezó su cierre '+nC120+' de hoy');toast('Empiezas tu cierre '+nC120+'. Carga lo que vas a llevar')",
1
],
[
"R",
"rw('Desgaste','~'+money(num(v.desg||0.6)*30000)+' al año con 30,000 km')",
"(num(v.kmMes)>0?rw('Desgaste','~'+money(tasa68(v)*num(v.kmMes)*12)+' al año ('+Math.round(num(v.kmMes)*12).toLocaleString('es-MX')+' km)'):'')",
1
],
[
"R",
"v.desg!=null&&v.desg!==''?v.desg:0.6",
"tasa68(v)",
1
],
[
"R",
"num(vh.desg||0.6)",
"tasa68(vh)",
2
],
[
"R",
"vf.desg!==''?num(vf.desg):0.6",
"vf.desg!==''?num(vf.desg):''",
1
],
[
"R",
"vh.desg!=null&&vh.desg!==''?vh.desg:0.6",
"tasa68(vh)",
1
],
[
"R",
"if(num(vh.capL)>150){var a=ahorroCamion();",
"if(num(vh.capL)>150&&window.PN_MODO!=='vacio'){var a=ahorroCamion();",
1
],
[
"R",
"gs=num(vh.kmMes)/(rendInfo(vh).rend||10)*num(vh.precio)+num(vh.kmMes)*tasa68(vh)+vehAnual(vh)/12+num(vh.sueldoMes||9000);",
"gs=(rendInfo(vh).rend?num(vh.kmMes)/rendInfo(vh).rend*num(vh.precio):0)+num(vh.kmMes)*tasa68(vh)+vehAnual(vh)/12+num(vh.sueldoMes);",
1
],
[
"R",
"Una sola NP300 tendría que visitar",
"Un solo vehículo tendría que visitar",
1
],
[
"R",
"'Comprar un vehículo','Una NP300 nueva, por ejemplo'",
"'Comprar un vehículo','Nuevo o usado'",
1
],
[
"R",
"function logCash(){return sum(S.log,function(l){return l.pago+l.abono})}",
"function logCash(){return sum(S.log||[],function(l){return num(l&&l.pago)+num(l&&l.abono)})}",
1
],
[
"R",
"function cobAdm(){return sum(S.cobros,function(x){return x.m})}",
"function cobAdm(){return sum(S.cobros||[],function(x){return num(x&&x.m)})}",
1
],
[
"R",
"function addedG(){return sum(S.gastos,function(g){return g.caja===false?0:g.m})}",
"function addedG(){return sum(S.gastos||[],function(g){return !g||g.caja===false?0:num(g.m)})}",
1
],
[
"R",
"function credTotal(){return sum(S.cli,function(c){return c.cred})}",
"function credTotal(){return sum(S.cli||[],function(c){return num(c&&c.cred)})}",
1
],
[
"R",
"money=function(n){n=Math.round(num(n));return (n<0?'−$':'$')+Math.abs(n).toLocaleString('es-MX')};",
"money=function(n){n=Math.round(num(n)*100)/100;var a=Math.abs(n),ent=Math.abs(a-Math.round(a))<0.005;return (n<0?'−$':'$')+(ent?Math.round(a).toLocaleString('es-MX'):a.toLocaleString('es-MX',{minimumFractionDigits:2,maximumFractionDigits:2}))};",
1
],
[
"R",
"toast('Escribe cuánto efectivo recibiste');return}if(num(S.cierreRec)===0",
"toast('Escribe cuánto efectivo recibiste');return}if(num(S.cierreRec)<0){e.stopImmediatePropagation();window._faltaSel='#crec';toast('El efectivo recibido no puede ser negativo');return}if(num(S.cierreRec)===0",
1
],
[
"R",
"else if(a==='regcierre'){if(S.cierreRec===''){toast('Escribe el efectivo que recibiste');return}",
"else if(a==='regcierre'){if(S.cierreRec===''){toast('Escribe el efectivo que recibiste');return}if(num(S.cierreRec)<0){toast('El efectivo recibido no puede ser negativo');return}",
1
],
[
"R",
"if(nf.length&&FOTOS_OBLIGATORIAS){sl.err='Faltan fotos: '",
"if(nf.length&&FOTOS_OBLIGATORIAS&&!(S.arOn&&sl.fotoSkip124)){sl.err='Faltan fotos: '",
1
],
[
"R",
"if(n.img)h+='<img src=\"'+n.img+'\" alt=\"Nota de remisión como imagen\" style=\"width:100%;margin-top:8px;border:1px solid var(--line);border-radius:10px\"><div class=\"lbl\">Mantén presionada la imagen para guardarla o compartirla.</div>';",
"if(n.img)h+=tkImgHTML129(n);",
1
],
[
"R",
"cx.drawImage(im,0,0,w,h);var sh=Math.max(22,Math.round(w*22/480));cx.fillStyle='rgba(0,0,0,.6)';cx.fillRect(0,h-sh,w,sh);cx.fillStyle='#fff';cx.font=Math.round(sh*0.6)+'px sans-serif';\n  cx.fillText(new Date().toLocaleString('es-MX')+' · '+vehHoy().pl+(typeof quienFoto73==='function'?' · '+quienFoto73():''),Math.round(sh*0.3),h-Math.round(sh*0.3));\n  S.salida[inp.dataset.grp||'fotos'][k]=cv.toDataURL('image/jpeg',FOTO_Q119);",
"cx.drawImage(im,0,0,w,h);/* 138: una sola marca, arriba */if(!/^foto-\\d+\\.jpg$/.test(f.name||'')){try{cam73Sello(cx,w,h)}catch(e){}}\n  var u137=cv.toDataURL('image/jpeg',FOTO_Q119);if(fotoRepetida137(inp.dataset.grp||'fotos',u137)){toast('Esa es la misma foto de la salida. Toma una foto nueva del vehículo como está ahora.');try{inp.value=''}catch(e){}return}S.salida[inp.dataset.grp||'fotos'][k]=u137;",
1
],
[
"R",
"+chipsTank('tankini',c.tankIni,false)",
"+chipsTank('tankini',c.tankIni,false)+gasTile134('fotos')",
1
],
[
"R",
"+chipsTank('tank',c.tank||c.tankIni,c.sent)+'</div>'",
"+chipsTank('tank',c.tank||c.tankIni,c.sent)+gasTile134('fotosFin')+'</div>'",
1
]
];
