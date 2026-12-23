# Reporte del DUEÑO · URGENTE · 1.0.103 · 22 de enero, segunda parte

Redmi, administrador. `ultimaFalla` vacía. Viaje combinado completo (roatán y macho) y segunda vuelta del chofer.

## (a) Dinero e inventario

### 1. GRAVÍSIMO: al empezar la segunda vuelta se borra lo que el chofer regresó en la primera
1. El dueño recibe el cierre 1: 1 caja, 10 kg y 5 vacías. Bodega: 16 maduras, 60 kg, 9 vacías, 207 taras.
2. El chofer empieza "cierre 2" y carga 3 cajas.
3. **Debía quedar:** 13 maduras, 60 kg, 9 vacías. **Quedó:** 12 maduras, 50 kg, 4 vacías, 201 taras. Igual en los dos celulares.

La vuelta 1 quedó archivada en `rutasHist` con la recepción del día 21 (9 cajas, 30 kg). Parece la misma raíz del reporte 1542: `S.recep` se queda pegada de un día a otro. El chofer reporta aparte que la carga se descontó dos veces.

### 2. GRAVE: en un viaje con dos proveedores, el pago se lo reparte a los dos
- Pagué **$2,000 en efectivo al de roatán** (fruta: $7,980) y **$0 al de macho** (fruta: $3,100).
- "Costo del viaje", paso 8, dice: al de roatán $1,440.43 y al de macho $559.57. Reparte el pago según el costo.
- Debe decir: roatán $5,980 y macho $3,100 (más $1,500 anteriores, $4,600). Dice $6,539.57 y $4,040.43. El total sí cuadra, pero cada saldo está mal. Capturas dueno/129, 138, 152-costo-p8.

### 3. GRAVE: "Poner lo estimado" mete 360 litros a un viaje de 180 km
- En la misma pantalla dice "Por el medidor ~20 L", y el tanque es de 80 L.
- Al tocarlo, la caja sube de $209.87 a **$370.93** y el macho de $10.49 a $18.16, sin aviso. Se vende a $260. Capturas dueno/147, 148.
- La app ya sospecha del dato que lo causa ("Anotó 40 litros, solo le cabían unos 0"), pero lo usa. Un rendimiento de 0.5 km/L debería descartarse.

### 4. SERIO: el desgaste no coincide en la misma pantalla
- El desglose suma $108 (180 km × $0.60). Abajo dice "180 km × $0.70 = $126 · Se sumaron $126". Por eso la ficha decía $210.20 y el asistente $209.87. Capturas dueno/145, 150, 151.

### 5. SERIO: la alarma de taras ofrece esconder el faltante
- Detecta bien que faltan 11, pero lo explica como "importar o dar de alta clientes" y ofrece "registrar −11 como saldo inicial". Captura dueno/168.

### 6. SERIO: clientes pasados para mañana aparecen hoy
- Rutas → **Mañana** → 3 clientes al chofer nuevo → "Para siempre". Dos de ellos, ya visitados hoy por el otro chofer, le aparecieron en su ruta de **hoy**. Captura dueno/167.

### 7. SERIO (seguridad): la pista del PIN se publica en el historial
- La app acepta una pista que contiene el PIN completo, y el historial la muestra: "Pista: es el ****". No debería aceptarla ni guardarla ahí.

### 8. El pago al proveedor en el camino no avisa que no hay dinero
- La caja estaba en −$1,580 y dejó pagar $2,000. Tampoco aparece en "Cómo van las cuentas". Captura dueno/129.

## (b) Confuso para el dueño

9. "Ver y repartir clientes": al marcar el primero, "Mover a" tapa 60 % de la pantalla y a los demás clientes. La tarjeta del chofer se encima en el título. Captura dueno/165-barra-tapa.
10. "No se visitó hoy" en un cliente que sí se visitó en la primera vuelta. Misma captura.
11. "De regreso, paso 3 de 4" abre otro asistente adentro: "Costo del viaje, paso 1 de 8", con dos barras de avance. Captura dueno/145.
12. La ubicación del proveedor es obligatoria y no hay "Después". Sin GPS no se podría continuar (no lo probé sin GPS). Capturas dueno/132, 133.
13. Las cajas prestadas por el proveedor (39) entran como propias. Falta confirmar si quedan anotadas como deuda de cajas.
14. "Llegó 40 de 300 pactadas": el dueño nunca pactó 300, ese número viene de fábrica.

## Lo que sí funcionó
- El viaje se conserva aunque el dueño salga a recibir un cierre a la mitad.
- Peso cargado menos vacío: 840 kg, 21 kg por caja. La segunda parada ya trae puesto el peso anterior.
- Entradas a bodega, taras y caja del viaje, exactas. Costo por caja con combustible real: $218.82, exacto.
- Muy claras: "Llevas / Gastos" de regreso, "¿Ya registraste todos tus gastos?", "Sobran 39 cajas, ¿qué pasó?" y el resumen antes de guardar.
- Dar de alta un chofer con su acceso: fácil, con usuario y clave sugeridos.
