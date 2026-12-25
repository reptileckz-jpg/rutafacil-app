# Chofer (S7) · martes 20 de julio de 2027 · 1.0.125 · Sin señal también se pierde la venta; mayoreo sin permiso ya está bloqueado

Fecha simulada solo dentro de RF Pruebas. Precio: $450 caja. (D) = lo vio el dueño. `ultimaFalla`: no la revisé.

## Resultado
- El dueño recibió contando lo real: $1,352, 5 llenas y 3 vacías. Bodega: 17 llenas, 20 kg y 116 vacías (D).
- Le llegaron la corrección de Meche con mi motivo (2 URGENTES), el aviso del sobrante y la petición de $400, que rechazó (D).
- **GRAVE para el chofer: la app me cobró $450 por la caja "faltante", aunque ya había entregado ese dinero, y el dueño no lo pudo quitar** (D). Lo compensó con un "Extra" de $450.

## Errores

**1. GRAVE · Sin señal, cerrar la app a 0.5 s de guardar pierde la venta**

| Sin señal, a la fuerza | Venta | Al abrir sin señal | Al volver la señal |
|---|---|---|---|
| 0.5 s (0.8) · El Jarocho, $450 + $1 | **Perdida** | no está | no está |
| 1.5 s (1.9) · Doña Chela, $450 + $1 | bien | está | está una sola vez |

- Entre paréntesis, cuándo terminó la orden de cerrar. Cada tiempo se probó una vez.
- Junto con la tabla del 17, apunta al guardado en el celular y no a la nube.

**2. Deja pedir permiso con un precio debajo del mínimo**
1. "Más opciones" > "Mayoreo a mano". Dice "Mínimo permitido: $420 por caja".
2. Escribí $400 y toqué "Pedir permiso".
3. Dijo "Se le pidió permiso al administrador". Esperaba que no aceptara menos de $420. Captura 1756.

## Cosas confusas
1. **Meche me sale un día que no le toca y la app no dice por qué.** No menciona que ayer estaba cerrada ni que falló visitas. Captura 1746.
2. El chofer no puede corregir las cajas llenas que regresa: la app dice 6 y traigo 5. Captura 1760.

## Ya funciona
1. **Vender más barato sin permiso está bloqueado.** Con $400 y con $430 no deja pasar: "Pide permiso para el mayoreo o cambia a precio normal". Capturas 1754.
2. **Corregir una venta pide motivo.** Bajé a Meche de 2 cajas a 1; muestra el antes y el ahora, no acepta el motivo vacío y dice que le avisa al administrador. Capturas 1758, 1759.
3. **"Cerrado" en la vuelta 2 esta vez sí pasó al día siguiente.** El 14 no pasó, así que la segunda vuelta por sí sola no lo explica.
4. El cierre volvió a notar el dinero de más: "Sobran $451".
5. Subida después del cierre: 0 pendientes a los 9.3 s.

## Números del día
- **Real:** salí con 8 cajas, vendí 3, regresan 5; $1,350 + $2 de abonos = $1,352; 3 vacías.
- **Anotado:** 2 cajas, regresan 6; $900 + $1 = $901; 2 vacías.
- 91,265 a 91,285 km. Tanque 3/4, sin gasolina.
