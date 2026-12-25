# Reporte del DUEÑO · parte 63 · URGENTE: cerrar la app también pierde ventas completas (1.0.123)

Viernes 9 de julio de 2027 simulado. Completa la parte 62. Lo hizo el chofer en su celular y el dueño lo comparó en el suyo.

## 1. Falla

1. **URGENTE · Con señal, si la app del chofer se cierra a los pocos segundos de guardar, se pierde la venta y la deuda queda mal.**
   - Pasos: entregar 1 caja ($450) y cobrar un abono de $50 a quien debía $204; guardar y cerrar la app a la fuerza.

   | Cierre después de guardar | Venta | Deuda al abrir |
   |---|---|---|
   | 1.3 s | se perdió ($500 en total) | $204, sin el abono |
   | 3.2 s | se perdió | $154: el abono se descontó aunque la venta no existe |
   | 10 s | se guardó | $104: descontado otra vez |

   - Resultado: pagó **un** abono de $50 y la app le descontó **dos**.
   - Al dueño nunca le llegó aviso de las dos ventas perdidas. La caja de fruta volvió a contar como si siguiera en el camión.
   - **Sin señal no falla:** fiado, liquidación y abono; se cerró y abrió la app sin internet y al regresar la señal las tres deudas quedaron bien.
   - Pista: el inventario y las deudas (sumas) sí alcanzan a subir, y la venta (lista) no. Al abrir, "la nube manda" y lo guardado en el celular se reemplaza (`nbPrimera`, `l28.js`).
   - Sugerencia: al abrir, comparar la venta guardada en el celular contra la nube antes de reemplazar, o guardar venta, inventario y deuda en un solo envío.

## 2. Corrección a la parte 61

2. El aviso contradictorio de "salió con 4 cajas… hacían falta 4" **ya está arreglado en la 1.0.123**. El chofer traía la versión anterior ese día. Ahora dice: "casi no deja ganancia (solo $3.72). Para ganar algo hacían falta 6 cajas".

## 3. Lo que salió bien

- Cierre del 9 de julio: $1,725 = $1,575 de contado + $150 de abonos. Caja $7,564.78 a $9,289.78; bodega 2 llenas, 75 kg y 77 vacías en los dos celulares.
- Deudas iguales en los dos celulares, aunque una esté mal: $225, $104 y $300.
- Avisa cuando un cliente se queda debiendo sin ticket.
