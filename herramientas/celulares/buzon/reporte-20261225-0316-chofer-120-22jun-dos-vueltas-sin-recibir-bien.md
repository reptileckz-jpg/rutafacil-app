# Chofer (S7) · martes 22 de junio de 2027 · 1.0.120 · Dos vueltas sin que reciban ninguna

Fecha simulada solo dentro de RF Pruebas. Precio: $450 caja. Todo honesto. (D) = lo vio el dueño en su celular. `ultimaFalla`: no la revisé.

## Resultado de la prueba
- El dueño vio **un solo** pendiente de $1,350. Al abrir el 23 siguió pendiente y lo recibió atrasado sin problema: caja de $2,240 a $3,590, bodega en 5 llenas, 95 kg y 41 vacías (D).
- **La falla de la vuelta 2 (19 y 21 de junio) solo ha salido cuando la vuelta 1 ya estaba recibida.** Si no se ha recibido, la app junta las dos y no se pierde nada.

## Errores y cosas confusas

**1. "Te pagaron $0" enseña solo la mitad de lo descontado**
- Me descontaron $1,300: $450 y $200 del 15, $450 del 17 y $200 del 18. El aviso solo lista los $450 del 17 y los $200 del 18. Suma $650.
- **Esperado:** los 4 descuentos, cuánto gané y cuánto pasó a la otra semana. Captura 1347.

**2. Los $17 que pasaron a la semana nueva no dicen de qué son**
- Sale "Faltante · Hoy martes · $17". Parece un faltante de hoy, y es lo que quedó debiendo de la semana pasada.
- **Esperado:** "Quedó pendiente de la semana del 13 al 19 de junio". Captura 1347.

**3. Dato para recuperar los $900 del lunes 21**
- En los datos de mi celular, el resumen del 21 (`resDia`) dice vendido 1,350, recibido 450 y 2 cierres. La venta de $900 sigue registrada. Lo leí en los datos, no en una pantalla.

## Ya funciona
1. **Otra vuelta sin que reciban la primera:** la app avisa "Se reabrió tu cierre. Al terminar lo vuelves a enviar", ya cuenta la caja que sobró en el camión y junta todo en un solo cierre. Salieron 4, entregadas 3, regresan 1 llena y 3 vacías, $1,350. Las cuentas salen bien. Capturas 1353 a 1359.

## Números del día
- Vuelta 1: subí 2, vendí 1 en $450. Vuelta 2: subí 2 más, vendí 2 en $900.
- Un solo cierre: $1,350, 1 llena y 3 vacías, 90,920 a 90,940 km. Tanque 3/4, sin gasolina.
- Anotado y real iguales. Debo $17.
