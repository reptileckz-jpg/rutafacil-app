# Causa probable de los cierres que reviven + "Borrar datos de prueba" incompleto (1.0.89)

## 1. Por qué no protegió el arreglo 54
Leí `tema-buzon54.js`. La memoria `rec54` solo se guarda dentro de `atrasSale93`, o sea, cuando el dueño recibe un cierre **atrasado** (Rutas > "Recibir su cierre"). Cuando lo recibe **normal, el mismo día** (Inicio > "mandó su cierre" > "Sí, llegó todo eso"), no se guarda nada.

Coincide con lo que vi:
- 28 y 29: recibidos normal → revivieron.
- El 28 sí se pudo recibir otra vez como atrasado, porque la memoria no sabía de él.
- La caja: también falta guardar el efectivo del cierre normal, por eso se perdieron los $370 del 29.

**Sugerencia:** guardar en `rec54` también al recibir normal. La prueba t54 debería cubrir ese camino, que es el de todos los días.

## 2. "Borrar datos de prueba" no borra los cierres y la caja sube sola
Ajustes > Respaldo y datos > Borrar datos de prueba > "Sí, borrar". Dice que borra "ventas, gastos, cargas, **cierres**, deudas y movimientos".

| | Esperado | Pasó |
|---|---|---|
| Ventas, gastos, deudas, inventario | 0 | 0 ✓ |
| Cierres guardados (`atras93`) | 0 | **6** |
| Caja (base $5,000) | $5,000 | **$6,050**, y al reabrir **$7,100** |
| Taras | 0 | **37** |

La caja sumó dos veces el cierre viejo del 28 ($1,050): hay 2 entradas iguales en `cierresPrev`. Al abrir 2 veces más ya no subió. Parece que `rec54` (en `localStorage`) lo vuelve a agregar.

Nota honesta: antes de usar el botón yo había reiniciado este negocio con la función interna, y esos 6 cierres venían de ahí. Aun así, el botón debía quitarlos.

`ultimaFalla` después de borrar: `datos181 · admin · inicio · paradas sin cliente quitadas (7)`.

La pregunta tampoco avisa que la fruta y las taras de la bodega quedan en 0.

## 3. Configuración desde cero en la 1.0.89
**Arreglado:** el precio que escribe el dueño (260 y 18) ya no cambia; la ubicación de la bodega se guarda y se cierra bien. El resumen final está muy claro.

**Falta:**
1. **El pin del mapa sale como imagen rota** ("Ma…") en "Ubicación de Bodega", y pide arrastrarlo.
2. En Personal, el dueño sigue con el nombre de ejemplo aunque escribió otro.
3. El PIN se pide una sola vez, sin repetirlo ni poder verlo.
4. Si se deja vacío el mayoreo, deja pasar 2 partes más y al final regresa a esa parte. Convendría avisar ahí mismo.
5. "8 pasos cortos", pero el paso 2 tiene 6 partes, el 7 tiene 5, y cada vehículo son 15 pantallas.
