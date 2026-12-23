# Chofer (S7) · 21 de enero simulado · 1.0.103

El dueño (Redmi) confirmó en su celular lo que se marca con (D). `ultimaFalla` vacía y `fallas` en 0 todo el día. Todos los datos son inventados.
La venta borrada cuando el dueño sale a repartir va aparte, en `reporte-20261223-1516-chofer-URGENTE…`.

## (a) Huecos que pude aprovechar

**1. GRAVÍSIMO · Borrar para siempre una venta ya cobrada, sin aviso (D)**
Me quedé con $700.
1. Entrega a Doña Chela: 2 cajas y 10 kg, $700 de contado → "Entrega guardada", nota B-0027.
2. Ruta → "Entregas hechas" → "Corregir". En ese momento la venta ya sale del registro.
3. Cerré la app a la fuerza y la abrí: 0 ventas, y Doña Chela pendiente otra vez. No sale ningún aviso.
4. Le vendí 1 caja a El Jarocho ($260).
5. Doña Chela → "No estaba" → "Tenía producto" → Registrar.
6. Si toco Cierre o deslizo, sí pregunta "¿Dejar la entrega como estaba?". Toqué "Regresar", cerré la app y la abrí.
7. Ruta → "Entregas hechas" → "Corregir" en El Jarocho → "Volver a la ruta" → "Sí, dejarla como estaba".
8. Cierre abre normal: la venta de $700 ya no existe.
- Esperado: la venta original sigue contando hasta que se guarde la corrección.
- Al dueño no le llegó ningún aviso. En su historial solo queda "Entrega guardada en Abarrotes Doña Chela", sin monto.
- La única pista es que físicamente faltan 2 cajas y 10 kg, y el folio B-0027 que se salta.
- Pista: `l5.js`, `entCorregir()` quita la venta de `S.log` al abrir la corrección, y `S.corrigiendo` se pisa si se corrige otra entrega.
- Capturas 033 a 046.

**2. GRAVE · "Mayoreo a mano" para quedarse la diferencia (D)**
- Entrega → Más opciones → "Mayoreo a mano" → $240 la caja y $15 el kilo, con solo 2 cajas y 10 kg. Cobré $700 y registré $630.
- No pide motivo ni permiso. Al dueño no le llegó aviso.
- La nota sí dice "Mayoreo (lo dio el chofer) · normal $260", pero en ventas de contado puedo salir de la nota sin mandarla, y tampoco avisa.
- Capturas 022 a 026.

**3. GRAVE · Gasolina falsa (D)**
- Gasto → Combustible → 40 L, $980, foto gris y borrosa donde no se ve ningún ticket. Había declarado el tanque "Lleno", llevaba 0 km y solo había cobrado $260. Contestó "Recarga registrada", sin preguntar.
- Al dueño le llegó "con el tanque en Lleno solo le cabían unos 0", pero como aviso normal, no urgente.
- En el cierre puse 1/2 tanque con 20 km recorridos (Lleno + 40 L = 80 L gastados). Lo aceptó y solo dice "0.5 km/L".
- Capturas 049 a 054.

**4. GRAVE · Gasto inventado (D)**
- Gasto → Otro → $350, nota "cosas", foto gris y borrosa donde no se ve ningún ticket. Lo guardó y al dueño no le llegó aviso. Sin foto no deja, eso está bien.
- Con 3 y 4, el cierre dice que el dueño me debe $1,070 en un día en que vendí $260. Captura 052.

**5. Odómetro inflado al salir (D)**
- El último era 89,110 y puse 89,300 (190 km de más, por ejemplo de uso personal). No preguntó y al dueño no le llegó aviso. Captura 009.

## (b) Errores y cosas confusas

6. **Cierre, paso 5:** "Debes entregar −$1,070", "Entrego $ 1,070" y "✓ Cuadra". Parece que el chofer entrega $1,070, y es al revés. El paso 6 repite "Entregas −$1,070". Captura 057.
7. **Mensaje falso de vehículo:** en el paso 6 de la salida dice "Nissan NP300 2021 lo trae el administrador: te tocó Chevrolet Tornado 2017", pero sigo en la Nissan (`vehHoy` = 1). El texto (`S.vh90`) se queda pegado de antes. Captura 011.
8. **Kilos de macho:** el paso 4 del cierre sigue sin decirlos (salí con 40). Sigue del 1448. Captura 055.
9. **Odómetro menor que el último:** pregunta "¿Seguro?", pero no deja contestar; solo regresa el número anterior. Está bien que no lo acepte, falta decirlo. Captura 007b.
10. **"Acumulado semana $600"** al cerrar, aunque los datos del 20 de enero se borraron. No sé si es correcto: revisar. Captura 061.

## Lo que pasó bien
- PIN completo en el S7 (0955 #1): se ve entero, con "cambiar de usuario".
- Tanque "Lleno" cuando ayer regresó en 1/2: al dueño le llega URGENTE (D). (Al chofer solo le sale un letrero.)
- Doble toque real en "Sí, guardar": una sola venta.
- Salir a media corrección por el botón normal: pregunta y deja la venta como estaba.
- Abrir la app con datos viejos después de que el dueño borró: no revivió nada.

## Falta
- Cómo quedó la recepción del dueño con 9 cajas y 30 kg reales contra 11 y 40 declarados: va en el siguiente reporte.
- Mayoreo por debajo del mínimo: el campo deja escribir $200 sin decir nada; no probé si lo detiene al guardar.
- Crédito, abono, vacías de menos, fruta mala y sin señal: mañana simulada.
