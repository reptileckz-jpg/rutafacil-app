# Chofer (S7) · lunes 2 de agosto de 2027 · 1.0.129 · Sin señal: 3 de 3 bien a 0.5-1 s, 2 de 2 perdidas al cerrar de inmediato

Fecha simulada solo dentro de RF Pruebas. Precio: $450 caja. Día honesto. (D) = lo vio el dueño. `ultimaFalla`: no la revisé.

## Resultado
- El dueño recibió contando lo real: $2,705, 3 llenas y 5 vacías. Bodega: 9 llenas, 15 kg y 128 vacías. No me cobró nada (D).
- **La venta rápida sin vacía tampoco le avisó a él** (D). El arreglo 4 de la 1.0.129 no funcionó en esta prueba.

## Tabla sin señal
Cada venta: 1 caja ($450) y $1 de abono. El tiempo cuenta desde que la venta aparece en la memoria de la app; entre paréntesis, cuándo terminó la orden de cerrar. `g86t − j86.t` se leyó antes de recargar.

| Cierre | Cliente | ¿Guardada? | Ventas en `j86` | `g86t − j86.t` | log al abrir (`d86`) |
|---|---|---|---|---|---|
| Inmediato (0.69 s) | Doña Chela | **no** | 1 de 2 | 65.9 s | 1 |
| 0.5 s (0.86) | El Jarocho | sí | 1 de 1 | +0.69 s | 1 |
| 0.8 s (1.39) | Meche | sí | 2 de 2 | +0.69 s | 2 |
| 1 s (1.56) | Doña Chela | sí | 3 de 3 | −2.06 s | 3 |
| Inmediato (0.59 s) | Doña Chela | **no** | 3 de 4 | 111.3 s | 3 |

- Al volver la señal, las 3 guardadas subieron una sola vez y la deuda bajó $1 en cada una.
- Cada tiempo se probó una vez; el inmediato, dos.

## Errores
**1. Cerrar justo al guardar, sin señal, todavía pierde la venta (2 de 2)**
- La venta ya estaba en `S.log`, pero `j86` en el celular no la traía. Puede ser que la nota se escriba tarde, o que Android cierre la app antes de pasar `localStorage` al disco. No lo sé.
- En ningún caso salió "Se recuperó 1 venta…" en el historial. En 0.5 y 0.8 s el guardado completo terminó después de la nota, así que ahí no hizo falta recuperar. **No vi trabajar la recuperación.**
- En el caso de 1 s, `j86` era más nueva que `g86t`, pero `d86` ya traía log 3 antes de cerrar.

**2. Venta rápida sin regresar la vacía: en el celular del chofer no queda registro**
- Pasos: Venta rápida, 1 caja, 0 vacías, guardar. Sale "Seguiría debiendo 1 caja".
- Pasó: `S.vacRap86` no existe en el S7, ni después de la venta ni del cierre, y no encontré aviso en `avPrecio`. Captura 1960.

**3. Un pedido sin entregar no sale en "Quedó 1 cliente sin visitar"**
- Pasos: Doña Chela ya tenía una entrega; se le agrega un pedido y no se entrega; cierre.
- Pasó: el paso 4 no lo menciona, aunque la parada sigue pendiente. Puede ser porque el mismo cliente ya tiene otra entrega. Capturas 1961, 1969.

## No probado
- **Cancelar en el aviso de pérdida de la vuelta 2.** La app contaba 4 cajas en el camión; con 1 más eran 5 y no sale el aviso.

## Ya funciona
1. El Jarocho, "Cerrado" el sábado, salió el lunes y fue el primero.
2. El cierre notó el dinero de más en las dos vueltas: "Sobran $902".
3. La vuelta 2 contó bien la carga: salieron 9 (8 + 1).

## Números del día
- **Real:** 9 cajas cargadas, 6 vendidas, 3 regresan; $2,700 + $5 = $2,705; 5 vacías.
- **Anotado:** 4 vendidas, 5 regresan; $1,803; 3 vacías.
- 91,485 a 91,510 km. Tanque 3/4, sin gasolina. Ganancia del chofer según la app: $240.06.
