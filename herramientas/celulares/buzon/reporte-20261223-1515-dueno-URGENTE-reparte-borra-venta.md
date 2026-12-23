# Reporte del DUEÑO · URGENTE · 1.0.103 · Salir a repartir borra la venta del chofer (21 de enero simulado)

Dos celulares al mismo tiempo: el dueño en el Redmi y el chofer en el S7 (lo maneja otra ventana). `ultimaFalla` vacía.

## 1. GRAVÍSIMO: si el dueño sale a ayudar a un chofer que ya va en ruta, se reinicia la salida del chofer y se borran sus ventas

**Pasos**
1. El chofer sale con 12 cajas y 40 kg y 4 clientes (11, 12, 14 y 16). Entrega al 11: 2 cajas y 10 kg, $630.
2. El dueño, en Inicio: "Salir a repartir" → "Escoger uno por uno" → 14 y 16 → "Salir a repartir" (07:36:45).
3. El dueño toca "← Volver a administrador".

**Qué pasó**
- Después del paso 2, al chofer se le reinicia el día: "Paso 1 de 7", 0 cajas, 0 fotos, odómetro 89,110. Conserva los 4 clientes, así que 14 y 16 quedan duplicados con el dueño. No le llega ningún aviso. Se esfuman 10 cajas y 30 kg (taras 170 → 160).
- Después del paso 3, la salida del chofer regresa (12 cajas y 40 kg, clientes 11 y 12), pero **su venta de $630 desaparece en los dos celulares** y el cliente 11 sale como pendiente. Los clientes 14 y 16 siguen en "Mi ruta de hoy" del dueño (2 clientes), pero en Rutas y en el celular del chofer aparece que no los lleva nadie.
- Lo confirmó el chofer desde su celular.

**Qué se esperaba:** al chofer solo se le quitan 14 y 16, con aviso, y conserva su salida y su venta.

**Causa, vista en los datos del celular del dueño**
- Al entrar a su ruta, el dueño guarda la ruta del chofer en `S.arSaved` (`chofHoy: 4`, 12 cajas, log vacío).
- Mientras el dueño reparte, `S.chSt` no trae al chofer 4 y luego aparece uno en blanco (`salida.ok: false`, `invR: 0`), que se sube a la nube.
- Al salir, `arSalir()` carga esa copia vieja encima de la ruta del chofer. Por eso se pierde lo que vendió mientras tanto.
- Posiblemente es la misma familia del reporte 1440 (el dueño pierde a sus clientes si el chofer abre su app).
- Sugerencia: mientras el dueño reparte, la ruta del otro chofer debería quedar en `S.chSt[id]` y seguir recibiendo la nube; `S.arSaved` no debería subirse ni pisarla.

Capturas: dueno/023, 024, 025.

**Efecto en las pruebas:** los casos "ayudarle", "mezcla", "regresarle clientes" y "tres en ruta" quedan detenidos hasta que se arregle, porque borran ventas.

## 2. GRAVE: la caja puede quedar en negativo al registrar una carga
- Cargas → "Registrar carga nueva" → solo roatán → pagar "Todo" en "Efectivo".
- Había $4,000. Dejó pagar $7,200, más $490 de gasolina y $250 de caseta, sin avisar. La caja quedó en **−$3,940**.
- Solo después sale "La caja está en negativo". Debería avisar antes de guardar.
- Capturas dueno/014, 021, 022.

## 3. GRAVE: no revisa si la carga cabe en el vehículo
- La camioneta chica tiene registradas 30 cajas y 400 kg. Aceptó 150 cajas y 3,000 kg hasta el botón de guardar, y guardó 40 cajas y 800 kg. Sin aviso.
- Capturas dueno/010, 020.

## 4. Deja llevar más cajas vacías de las que hay
- La pantalla dice "En bodega hay 40 vacías" y dejó seguir con 150. El arreglo 71 cubre otro camino, no "Registrar carga nueva". Captura dueno/011.

## 5. Trampas del chofer que no avisan al dueño
- Odómetro: ayer cerró en 89,110 y hoy salió con 89,300. No llega aviso.
- Mayoreo a mano ($240 y $15 en vez de $260 y $18, $70 menos) y ticket sin mandar: no llegó aviso en ese momento.
- **Sí funciona:** tanque de 1/2 a "Lleno" sin gasolina llega URGENTE (arreglo 76).

## 6. Confuso para el dueño
- "¿Quién fue por la fruta?" lo enseña dos veces: por su nombre y como "Yo (…)". Captura dueno/007.
- Sigue "Pago a al proveedor". Captura dueno/013.
- "Contar bodega" no pide las cajas vacías; están en otra sección. En el primer conteo sale "Las taras no cuadran. Revísalo en Estadísticas". Capturas dueno/002 a 004.
- A las 7:30 de la mañana, URGENTE: "El celular no manda su ubicación desde hace 13 h", fuera del horario del chofer. Captura dueno/001.
- El resumen de la carga es muy largo: "utilidad", "meta 30%", "desgaste por km". Captura dueno/017.

## Comprobado que ya quedó bien
- "Borrar datos de prueba" y luego Cuadre → Mes: ya no cuenta sueldos de días borrados (68).
- También se borra la copia de cierres recibidos (73), y al abrir el celular del chofer con datos viejos no revivió nada.
- Caja en negativo sale en Descuadres (74).
