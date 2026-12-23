# Reporte del DUEÑO · URGENTE · 1.0.103 · Día simulado 22 de enero

Redmi, administrador. `ultimaFalla` vacía.

## (a) Dinero y huecos

### 1. GRAVÍSIMO: la app dice que anotó el faltante, pero no lo guarda
**Pasos**
1. El día 21 quedó recibido al otro día con el botón "Enterado" (reporte 1529-dueno-URGENTE-cierre-negativo).
2. El día 22 el chofer manda su cierre: 1 caja, 10 kg, 5 vacías, 4 cajas de fruta mala y $1,260.
3. El dueño: Recibir → "No, llegó diferente" → fruta mala **0** → Siguiente.
4. Sale "Faltan 4 cajas con fruta mala. Se le anota un faltante de **$1,040** y faltan 4 taras" → Terminar.

**Qué pasó:** no se guardó nada de eso. `S.faltantes` solo tiene los $700 del día 21, las vacías siguen en 9 y el historial no lo menciona. El efectivo sí entró bien (−2,840 + 1,260 = −1,580).

**Causa:** `S.recep` conserva la recepción del día 21 (9 cajas, 30 kg, −2, −10). En `l50.js:68` está `if(!S.recep)clk('recep')`, así que la recepción de hoy se salta. **Por ese mismo camino tampoco se registraría que falten cajas, kilos o vacías.**

La pantalla del cierre del 22 lo deja ver **antes de recibir**: "Recepción en bodega confirmada · llenas 9, esperaba 1 (−2) · kilos 30, esperaba 10 (−10) · se anotó faltante ($700)". Capturas dueno/118 a 122.

**Sugerencia:** limpiar `S.recep` al cambiar de día y al recibir un cierre atrasado, y que la recepción lleve su fecha.

### 2. GRAVE: una transferencia en "Registrar carga nueva" sale de la caja
- Carga de macho: $3,000, pagué $1,000 por transferencia y $400 de transporte. La caja bajó $1,400, `bancoMov` quedó vacío y no avisó que en el banco hay $0.
- El abono de $500 desde la pestaña **Pagos** sí funciona: "No alcanza el banco", y sale del banco.
- **Causa:** `tema-caja34.js` escucha `abonoprov`, `wzfin` y `pagook`, pero no `cmguardar`. Capturas dueno/077 a 092.

### 3. GRAVE: "Armar viaje" deja llevarse la camioneta que otro chofer trae en ruta
- El chofer andaba repartiendo con la Nissan. El dueño la escogió y salió al viaje sin ningún aviso. El paso 7 dice "ya la revisó (el chofer) a las 07:21". Capturas dueno/100 a 112.

### 4. GRAVE: la gasolina falsa echa a perder los cálculos del viaje
- Un chofer anotó 40 L falsos con 20 km. Ahora la app calcula 0.25 km por litro: "Este viaje ~391 km · **~1564 L · $38,318**" y "medio tanque te alcanza para ~10 km".
- Un rendimiento imposible debería descartarse y avisar. Capturas dueno/106, 107.

### 5. El chofer cobra y lo registra como crédito
- Cobró $780 en efectivo y lo anotó fiado. Al dueño no le llega aviso ni permiso por fiar. Lo único que lo delata es el texto "**dijo** que le mandó su ticket".
- El cambio de 4 cajas por fruta mala, con foto gris, tampoco avisa en el momento; se ve hasta recibir.

## (b) Confuso para el dueño

6. **Armar viaje no pregunta lo principal.** En 11 pasos nunca pide cuántas cajas o kilos traer, ni cuánto efectivo se lleva. Pone de fábrica 300 cajas, 600 kg, 320 vacías y salida a las 5:00. Después dice "Le dieron para gastos $0 · Debe regresar −$60".
7. "Tu ruta de hoy" sale de una bodega de la demo ("Sale de Banderilla"), que no es la de este negocio. Captura dueno/099.
8. "No cabe": dice que la Nissan lleva 160 cajas o 2,000 kg, pero está dada de alta con 70 cajas y 900 kg. Captura dueno/108.
9. En el paso 7 no hay botón "Atrás"; si te equivocas de vehículo, no lo puedes cambiar. Captura dueno/102.
10. Sale el medidor DEF (urea) en vehículos de gasolina, el tanque viene en "Lleno" aunque ayer regresó en 1/2, y la barra va en 28 % en el paso 8 de 11. Captura dueno/106.
11. En Proveedores dice "Solo salen los que venden ese producto", y en Roatán ofrece al de macho. "Que el chofer la guarde", cuando va el dueño. Captura dueno/097.
12. Una carga "La trajo el proveedor" pide después "Falta: combustible del viaje", aunque ya había calculado bien el costo ($11.33). Captura dueno/086.
13. En el cierre del chofer: "Gastos $2,350" y "Ganancia −$2,525.05" sin que él tuviera gastos (son del día anterior), y "Tiempo en ruta **−1:25 h**". Captura dueno/118.
14. Al enviar el chofer su cierre, la bodega suma sus cajas y vacías antes de que el dueño las cuente.

## Lo que sí funcionó
- Venta y corrección sin señal: llegaron las 5 ventas exactas. La corrección ($520 → $260) llegó URGENTE, con antes, después y motivo.
- Deuda sin ticket: llegó URGENTE.
- Al recibir ya pide las cajas de fruta mala (falta que lo guarde).
- Armar viaje detiene 320 vacías si solo hay 1, y avisa "No cabe" antes de seguir.
- Carga de macho: costo, ganancia, deuda y lote a madurar, bien calculados.
