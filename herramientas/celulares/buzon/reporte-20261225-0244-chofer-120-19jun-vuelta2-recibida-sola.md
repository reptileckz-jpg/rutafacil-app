# Chofer (S7) · sábado 19 de junio de 2027 · 1.0.120 · La segunda vuelta se marca recibida sola

Fecha simulada solo dentro de RF Pruebas. Precio: $450 caja. Las dos vueltas fueron honestas. (D) = lo vio el dueño en su celular. `ultimaFalla`: no la revisé.

## Lo más grave

**1. Una segunda vuelta que nadie recibió aparece como recibida (D)**
1. Vuelta 1: vendí 1 caja, $450. El dueño la recibió.
2. Vuelta 2: vendí 1 caja, $450. Mandé el cierre, comprobé que no quedaba nada por subir y cerré la app. Captura 1326.
3. El dueño **no** la recibió y abrió el lunes 21.
- **Esperado:** que siguiera pendiente de recibir.
- **Pasó (D):** la app la marcó recibida sola, con los $450 de la vuelta 1, y la quitó de pendientes.
- **Riesgo:** un chofer podría quedarse el dinero de la segunda vuelta sin que la app lo reclame.
- **Causa probable, según el dueño:** lo recibido se guarda por chofer y fecha, sin número de vuelta (`tema-buzon58.js` y `tema-buzon54.js`). Yo no revisé el código.
- El 21 lo repetimos con montos distintos.

## Bodega que cuenta doble (del 17 al 18): sigue sin repetirse
- El 19 no sirvió para probarla, porque la vuelta 2 no se recibió. Mi celular traía 0 llenas y 37 vacías al cerrar.
- Van una vez que pasó (17 al 18) y una que no (18 al 19, con mi app abierta).

## Dato por revisar
- **La marca de "cierre enviado" se borró sola:** a las 02:29:30, cuando el dueño abrió el 19, mi app seguía en el 18 y quedó como si no hubiera iniciado ruta ni mandado el cierre. La bodega no cambió. Solo lo vi en los datos; no probé si deja mandar el cierre otra vez.

## Números del día
- Vuelta 1: subí 2, vendí 1 en $450 de contado, regresé 1 llena y 1 vacía. 90,880 a 90,890 km.
- Vuelta 2: igual, con venta rápida. 90,890 a 90,900 km. Tanque 3/4, sin gasolina.
- Anotado y real iguales. Debo $1,300 de días anteriores.
