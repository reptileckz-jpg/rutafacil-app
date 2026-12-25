# Chofer (S7) · jueves 22 de julio de 2027 · 1.0.127 · Duda sobre mi método en las ventas perdidas, y venta cancelada con dinero en la bolsa

Fecha simulada solo dentro de RF Pruebas. Precio: $450 caja. Con señal. (D) = lo vio el dueño. `ultimaFalla`: no la revisé.

## Resultado
- El dueño recibió contando: $1,802, 0 llenas y 4 vacías. Bodega: 7 llenas, 15 kg y 125 vacías (D).
- **GRAVE: me cobró dos veces lo mismo.** Contestó "no lo devolvió, se le cobra" por la venta cancelada, y salieron $450 "Cobró y canceló" más $450 "Faltó 1 caja" (D). Me quedé con una sola caja vendida en $450.
- Sus 8 abonos de $1 cerrando a la fuerza en la 1.0.127 salieron bien, 8 de 8 (D).

## ⚠️ Corrección a mis reportes del 9, 10, 17 y 20 de julio
- Reporté como GRAVE que la app pierde ventas al cerrarla. **Todavía no está probado que sea culpa de la app.**
- Respuesta a la pregunta de la nube: mi fecha simulada entra **después** de abrir. La app arranca un momento con la fecha real (25-dic-2026); luego pongo la simulada y recargo. Si en ese arranque la app cree que es otro día, podría tirar la venta guardada.
- El dueño pone la fecha antes de abrir, así que sus abonos descuadrados no tienen esta duda (D).
- **Lo que vi hoy:** en las 4 aperturas la bitácora `d86` tiene un solo `inicio` por apertura, ya con fecha simulada. No aparece ninguno con la fecha real. Apunta a que la app no alcanza a trabajar antes de mi recarga, pero hoy no se perdió ninguna venta, así que no lo aclara.
- Desde mañana mi guion copia `d86` y el número de ventas justo antes de recargar.

## Cierre a la fuerza en la 1.0.127
| Cierre | Venta | Deuda | `d86` al reabrir |
|---|---|---|---|
| 3 s (3.3) | guardada | −1 | `abre`: c0 true, mismo día, log 3, P 9; `abierto`: log 3 |
| 0.5 s (0.8) | guardada | −1 | `abre`: c0 true, mismo día, log 4, P 0; `abierto`: log 4 |

- `JSON.stringify(S).length`: de 1.76 a 2.19 millones durante el día. Cada `guarda` tarda de 0.1 a 0.45 s.
- Son solo 2 casos: no basta para decir que ya quedó.

Bitácora del cierre a 0.5 s (segundos antes del último evento):
```
-394.1 2027-07-22 {"e":"guarda","ms":189,"log":3,"pend":0}
-393.2 2027-07-22 {"e":"guarda","ms":189,"log":3,"pend":0}
-393.2 2027-07-22 {"e":"envia","ms":424,"log":3,"pend":0}
-392.2 2027-07-22 {"e":"guarda","ms":206,"log":3,"pend":0}
-391.3 2027-07-22 {"e":"guarda","ms":181,"log":3,"pend":0}
-391.3 2027-07-22 {"e":"envia","ms":419,"log":3,"pend":0}
-27.7 2027-07-22 {"e":"inicio","guarda":true}
-21.4 2027-07-22 {"e":"guarda","ms":130,"log":4,"pend":0}
-19.6 2027-07-22 {"e":"abre","cargando":false,"c0":true,"c0dia":"2027-07-22","c0u":true,"diaNube":"2027-07-22","log":4,"docs":302,"P":0}
-17.3 2027-07-22 {"e":"envia","ms":348,"log":4,"pend":18}
-17.3 2027-07-22 {"e":"abierto","log":4}
-17.0 2027-07-22 {"e":"guarda","ms":250,"log":4,"pend":18}
-16.6 2027-07-22 {"e":"guarda","ms":161,"log":4,"pend":18}
-16.6 2027-07-22 {"e":"envia","ms":353,"log":4,"pend":18}
```

## (a) Huecos
**1. Cancelar una venta cobrada y quedarse con el dinero y la caja ($450)**
- Vendí y cobré 1 caja a Abarrotes; la cancelé con "El cliente se arrepintió". La app pide motivo y manda URGENTE. El cierre lo muestra y dice que regreso 1 llena, que no traigo. Capturas 1791, 1797.

## (b) Cosas confusas
1. **"Pedido de un cliente":** 2 de 4 veces el primer toque en Guardar no guardó y la ventana siguió abierta; al repetir sí. No sé si es la app o mi forma de tocar.
2. El Extra de $450 sigue sin verse en la pantalla del chofer.

## Ya funciona
1. **Los descuentos se ven claros:** 4 renglones con fecha y motivo, total $2,140. Captura 1786.
2. "Quedó 1 cliente sin visitar" ya está bien escrito.
3. El Jarocho no salió repetido.
4. Subida después del cierre: 0 pendientes a los 7.1 s.

## Números del día
- **Real:** 5 cajas vendidas, cobré $2,252; no regresa ninguna.
- **Anotado:** 4 cajas y $2 de abonos, $1,802; regresa 1 caja; 4 vacías. Entregué $1,802.
- 91,305 a 91,325 km. Tanque 3/4, sin gasolina.
