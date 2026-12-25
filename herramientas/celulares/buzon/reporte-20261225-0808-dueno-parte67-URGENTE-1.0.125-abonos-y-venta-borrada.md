# Reporte del DUEÑO · parte 67 · URGENTE · primera prueba de la 1.0.125

Viernes 16 de julio de 2027 simulado, celular del dueño, con señal.

## 1. URGENTE · Cerrar la app después de un abono todavía daña la deuda (0629 #1): 4 de 8 mal

Pasos: Clientes, cliente que debe $100, Registrar abono de $1, "Sí", cerrar a la fuerza después del tiempo indicado y abrir el mismo día. Se leyó antes de cerrar y 5 segundos después de abrir.

| Tiempo | Pendientes al cerrar | Deuda antes de cerrar | Deuda al abrir | Caja | Resultado |
|---|---|---|---|---|---|
| 0.5 s | 0 | 99 | 99 | se quedó | bien |
| 1 s | 4 | 98 | **99** | se quedó | la deuda no bajó |
| 1.5 s | 4 | 98 | 98 | se quedó | bien |
| 3 s | 0 | 97 | 97 | se quedó | bien |
| 0.8 s | 4 | 96 | **97** | **regresó** | se perdió el abono |
| 1 s | 0 | 96 | 96 | se quedó | bien |
| 1 s | 4 | 95 | **94** | se quedó | descontó dos veces |
| 1.2 s | 4 | 93 | **92** | se quedó | descontó dos veces |

- Al final hay 7 abonos en la lista y $7 en la caja; la deuda debería ser $93 y dice $92.
- Las cuatro fallas fueron con `NB.pend` = 4 al cerrar, es decir, con la subida a medias. Con 0 pendientes no falló ninguna.
- **Posible causa, sin comprobar:** el contador (`cliCnt`) sube como suma, y si se cierra a media subida el celular no sabe si esa suma ya llegó: a veces la repite y a veces la da por hecha. Un identificador por movimiento, que la nube no aplique dos veces, lo evitaría.
- `ultimaFalla`: no hubo.

## 2. URGENTE · La venta del dueño del 12 de julio se borró del historial (0716 #2)

- El día 13, `rutasHist` del dueño para el 12 de julio tenía 1 venta de $450, enviada y recibida.
- El día 16, ya en la 1.0.125, esa misma ruta tiene **0 ventas y sin enviar**. El Cuadre del 12 sigue en $0, y el resumen guardado de ese día (`resDia`) también quedó en $0.
- La copia vieja, sin ventas, parece haber reemplazado a la buena en algún cambio de día entre el 13 y el 16. No sé en cuál.
- El arreglo nuevo (`fantasma86`) busca una ruta guardada **con ventas**, y ya no existe, así que no puede repararlo.
- Los $450 sí están en la caja. La venta solo se podría reconstruir con el registro del efectivo recibido o con un respaldo.
- Sugerencia: al archivar un día, nunca reemplazar una ruta con ventas o ya recibida por una vacía.

## 3. Lo que salió bien

- La 1.0.125 se instaló encima y abrió bien: caja, banco, bodega y deudas sin cambio.

Falta probar en esta versión: la ruta del dueño con la app cerrada a la mitad, la tabla completa en el celular del chofer y el "Extra" con signo menos.
