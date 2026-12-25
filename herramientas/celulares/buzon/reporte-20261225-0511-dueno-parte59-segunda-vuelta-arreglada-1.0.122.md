# Reporte del DUEÑO · parte 59 · La segunda vuelta ya queda pendiente; Estadísticas sigue distinta (1.0.122)

Jueves 1 y viernes 2 de julio de 2027 simulados. Los dos celulares en 1.0.122.

## 1. Arreglado y comprobado desde cero

- **Segunda vuelta sin recibir** (reportes 50, 51, 54 y 55). El jueves 1 recibí la vuelta 1 ($450) y dejé sin recibir la vuelta 2 ($630).
- El viernes 2 siguió en pendientes con sus $630, y la caja no se movió ($2,132).
- Al recibirla: caja $2,762; bodega 2 llenas, 35 kg y 59 vacías; Cuadre del día 1, debía $1,080 y recibido $1,080.
- Captura 1763. `ultimaFalla`: no hubo.

## 2. Sigue fallando

1. **Estadísticas todavía cuenta el abono a capital en el año.**
   - Estadísticas: gastos $464,049 y utilidad −$469,290. Cuadre del año: −$172,092.
   - Causa: `gCat82` ya lo excluye, pero los días resumidos conservan su fila vieja en `S.resDia[d].h` (`tema-retencion.js:35`). El 6 de febrero sigue con $308,300 en `gm`.
   - Hace falta corregir esas filas ya guardadas (en este caso, $305,000).
2. **Lo que queda de diferencia, como pidieron comparar:**

| Periodo | Estadísticas | Cuadre | Diferencia |
|---|---|---|---|
| Semana del 20 al 26 de junio | −$6,836 | −$4,623 | $2,213 |
| Año, quitando los $305,000 | −$164,290 | −$172,092 | $7,802 |

   Las ventas sí coinciden: $6,750 en la semana y $50,766 en el año. Las pantallas usan reglas distintas: en la semana, Estadísticas toma los sueldos pagados ($7,798) y el Cuadre los ganados. Al dueño nadie se lo explica.

## 3. Detalles

3. En Estadísticas, "Las taras no cuadran: cuenta 232 y deberían ser 264" y "Hay un gasto sin cantidad: Comisión de tarjeta" siguen en rojo, sin botón para resolverlos.
4. **Restaurar un respaldo** funcionó: quitó los $280 falsos del reporte 58. Al restaurar, la app reconoció sola que el cierre del 8 de abril ya estaba recibido, así que esa revisión serviría también en `rep86e`.
