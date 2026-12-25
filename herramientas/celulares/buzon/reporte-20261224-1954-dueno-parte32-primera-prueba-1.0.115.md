# Reporte del DUEÑO · parte 32 · primera prueba de la 1.0.115

Miércoles 19 de mayo de 2027 simulado. Redmi con la 1.0.115; el S7 termina su día con la 1.0.114 y luego actualiza.

## Corrección a la parte 31

**Punto 2, "No avisa que la salida deja pérdida": sí avisa al dueño, pero tarde.** Hoy el chofer salió con 2 cajas a $420 y en Inicio salió "la vuelta sale con pérdida… mínimo 8 cajas; para ganar algo, 10". Las cuentas son exactas: 20 km × $3.04 = $60.84, más $200 de sueldo; cada caja deja $36.14; queda en −$188.56 (captura 1453). Lo que falta:
- Se calcula **después** de iniciar; antes, `viaje160(4)` da vacío. El chofer ya va en camino.
- Al chofer no le salió nada en su celular.
- No cuenta los kilos de macho y no hay autorización.
- El martes 18, con precio de $280 y costo de $373.86, no salió en ninguno de los dos. Se repite el jueves 20.

## Errores, del más grave al menos grave

1. **La venta del dueño del lunes 17 se borró para siempre** (pasó con la 1.0.114).
   - En el respaldo automático del 18, la venta de $280 está en `chSt[2]` y `arSt`, con el cierre enviado. En el del 19, las dos rutas están vacías y no hay ruta del 17 en `rutasHist`: se borró al cambiar del 18 al 19 sin archivarse.
   - La 1.0.115 ya no tenía de dónde recuperarla. El jueves 20 se repite la receta con la versión nueva.
   - Sugerencia: no vaciar nunca una ruta con cierre enviado si no quedó archivada.
2. **Cobrar, cancelar y quedarse el dinero sigue sin ser URGENTE** (ya reportado dos veces). El chofer cobró $420, canceló con "me equivoqué de cliente" y solo salió en "Lo que pasó hoy". Un estacionamiento de $60 sí sale URGENTE. Falta ver qué dice su cierre.
3. **"Ya apareció ✓" en Descuadres no quita el descuento.**
   - Pasos: Más → Descuadres → "Faltó al regresar 1 caja · $280" → "Ya apareció ✓".
   - Pasó: "Caso resuelto", pero al chofer se le siguen descontando los $280. "No descontar" solo está en la pantalla del cierre de ese día; al día siguiente no se encontró en Personal ni en Descuadres. Capturas 1451 y 1452.
   - Sugerencia: preguntar "¿Le quitamos el descuento de $280?".
4. **Adelanto sin efectivo:** ya avisa, pero ofrece transferencia aunque el banco no alcance. Con $169.46 en el banco y un adelanto de $5,000, "Aceptar" lo deja en −$4,830.54 (captura 1458).
5. **Los adelantos anulados antes de actualizar siguen descontándose:** $4,000 pendientes y "a pagar $0".
6. **Contar bodega marca el error en otra tarjeta.** Con una caja de más y sin escoger motivo, "Falta: por qué no cuadra" sale en "Meter a maduración → Cajas" y la pantalla salta allá (captura 1446). Está en `l82.js:98`, `marca78`.
7. **Descuadres muestra datos equivocados:** la caja faltó en la segunda vuelta y enseña la primera; dice "No anotó gasolina ni gastos" con $60 anotados, y "Odómetro de salida: no se anotó" cuando sí (captura 1451).
8. **Comisión de una tarjeta que no llegó:** la ficha dice "cuenta cuando el dinero entra", pero esa venta sigue sumando $20. Aclara el punto 9 de la parte 31: es error.

## Confuso para el dueño

9. **Precio de hoy:** $280 en verde con costo de $373.86, sin decir que pierde $93.86 por caja. Solo sale en "Revisar" (captura 1442).
10. **"Faltantes de efectivo −$810"** junta una tarjeta, una caja y taras sin detalle.
11. **Mapa en vivo:** antes de que el chofer abra, dice "Terminó · cierre enviado", que es de ayer.

## Arreglado y comprobado en la 1.0.115

- **Anular un adelanto:** regresa el dinero y "ya no se le descuenta"; su pago vuelve a $600.
- Al actualizar, caja, banco, bodega, gastos y rutas quedaron iguales.
- **Mayoreo a $350 sin permiso:** no deja (mínimo $395). **Venta fiada sin ticket:** URGENTE con el monto.
- **Conteo con motivo:** la bodega pasó de 3 a 4 sin merma.
- **Lo que pasa del sueldo** se descuenta la semana siguiente y lo dice.

Siguen: el cierre del chofer, la ruta del dueño el jueves 20 y el salto de más de 60 días.
