# Chofer (S7) · viernes 16 de julio de 2027 · 1.0.125 · Una vuelta, cambio, gasto de caseta y cliente "Cerrado"

Fecha simulada solo dentro de RF Pruebas. Precio: $450 caja, $18 kilo. Día honesto, con señal, esperando 10 s después de guardar. (D) = lo vio el dueño. `ultimaFalla`: no la revisé.

## Resultado
- El dueño recibió el cierre exacto: $2,380 y bodega 3 llenas, 20 kg y 100 vacías (D).
- Le llegó URGENTE del gasto "Otro" de $50 (D).
- El 17, Meche sí le sale primero en mi ruta (D). El 15 no salió, y la diferencia fue que el 14 hubo segunda vuelta.

## Errores

**1. Los abonos del dueño, cerrando su app a la fuerza, siguen descuadrando la deuda (D, y lo vi en mi celular)**
- El dueño hizo 8 abonos de $1 a El Jarocho. Quedaron 7 en la lista de cobros, y la deuda bajó $8 (de $100 a $92). Debía decir $93.
- En mi celular: 7 cobros y deuda de $92, con 0 pendientes. A medio camino vi 4 cobros y solo $3 menos.
- El detalle de los tiempos va en el reporte del dueño.

**2. La barra de ganancia tapa el botón "Otro" en Gasto (sigue)**
- Con la letra de este S7, la barra "💰 $60" cubre más de la mitad de "Otro". Solo se puede tocar la orilla izquierda. Captura 1683.

## Cosas confusas
1. **El chofer no tiene "Caseta" en Gasto.** Solo hay Combustible, Ponchadura o reparación, Estacionamiento y Otro.
2. **"Otro" se guarda sin decir qué fue.** La nota es opcional: quedó "Otro $50" y el cierre también dice solo "Otro". Captura 1682, 1685.
3. **Tarda más en subir.** Después de mandar el cierre pasaron más de 30 s para quedar en 0 pendientes (iba de 11 a 4 y de regreso a 5). El dueño estaba haciendo sus abonos cerca de esa hora; no sé si influyó.
4. Sigue diciendo "Quedaron 1 cliente sin visitar".

## Ya funciona
1. **Cambio con billete grande:** cobré $1,080 con $2,000 y dijo "Dale $920 de cambio". Captura 1678.
2. **El gasto se resta bien:** $2,430 − $50 = $2,380. Captura 1685.
3. Con 5 cajas y 10 kg no salió aviso de pérdida.

## Queda por revisar el 17
- Meche quedó "Cerrado" con un solo cierre. La app dijo "Pasa a la ruta de mañana".

## Números del día
- Subí 5 cajas y 10 kg y vendí todo; 5 vacías. 91,205 a 91,225 km. Tanque 3/4, sin gasolina. Anotado y real iguales.
