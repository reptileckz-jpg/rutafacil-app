# Dueño · RF Pruebas 1.0.106 · cierre del martes 26 de enero simulado y auditoría de Estadísticas

## A. Con fecha límite: antes del 1 de enero
1. **Ganancias no deja escoger 2027.** Estadísticas → Ganancias → Año solo ofrece "2026" y "2025", y con "Mes: ene 2027" dice "No hay movimientos en esa fecha", mientras arriba la ganancia del mes es −$9,142.
   - **Causa del año:** está escrito fijo en `base-v38.html:815` y `:855`. Conviene sacar los años de los datos. El mes vacío hay que revisarlo aparte (la lista usa `HIST`).

## B. Números que no son ciertos
2. **Rankings cuenta dos veces lo de hoy** del chofer que se está viendo. Sale $6,750 y la suma real es $5,450. Los rankings suman $10,320 y el mes $9,020 (el mes sí está bien).
3. **"Hoy por canal: venta en ruta $1,300"** solo cuenta al último chofer visto. Real: $2,950, 10 cajas y 20 kg.
4. **Gastos → "Registrado hoy"** suma $8,692.50, que son de seis días.
5. **Compras → "Más barato $0.00" y "Última compra $0.00"**: toma cargas sin costo como la mejor compra.
6. **Fondo de mantenimiento:** "se juntaron 26,400 km, sobró $17,330" por odómetros falsos, y la Tornado sale con 0 km aunque hoy recorrió 132.
7. **Tres ganancias distintas sin explicar:** mes −$9,142, Vehículos −$6,944 y −$7,039.83.
8. **Meta sin poner:** dice "vas a buen ritmo" y "vas abajo del ritmo". Mejor: "Pon tu meta".

## C. Recibir cierre con fruta mala (sigue al reporte urgente)
9. Se repitió con el otro chofer, **2 de 2**: la guía guarda el dinero y los $300 que faltaron, pero no las cajas ni la caja mala.
10. Al contar a mano, un intento rechazado borró los cuatro cuadros.
11. El chofer no ve sus faltantes: no le sale ni aviso ni pantalla.

## D. Viaje real del segundo chofer (día 25)
12. Entregó 470 kg. Le pagó $4,465 al proveedor y $60 de báscula, y se quedó $892. La app solo detectó $338.40 (el peso). No pide recibos ni se los enseña al dueño.

## E. Difícil de usar
13. Al abrir el 26 salieron **24 ventanas "Urgente" seguidas**. Mejor una sola lista.
14. Ajustes es una lista muy larga con textos técnicos ("este APK no trae Firebase", errores en inglés) y dos ajustes iguales para la poca fruta madura.
15. Deja dar vacaciones a quien todavía no le tocan, sin avisar que son adelantadas.
16. El cierre del dueño exige foto del odómetro, aunque arriba dice que puede omitir las fotos.

## F. Comprobado y bien
- Efectivo del día: 720 + 940 + 1,000 = $2,660; la caja subió exacto.
- Bodega final: 8 cajas, 92 kg y 25 vacías. Las 2 cajas que faltan son las malas que no trajeron.
- Ventas del mes, por producto, deudas de clientes y de proveedores: exactas.
- Costo de reparto: la cuenta está bien hecha, pero la gasolina falsa lo sube a $190.62 por caja.
- El aviso del efectivo incompleto, con motivo y tres opciones, es muy claro.
