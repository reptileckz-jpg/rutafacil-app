# Chofer (S7) · lunes 21 de junio de 2027 · 1.0.120 · COMPROBADO: la vuelta 2 sin recibir pierde el dinero

Fecha simulada solo dentro de RF Pruebas. Precio: $450 caja. Las dos vueltas fueron honestas. (D) = lo vio el dueño en su celular. `ultimaFalla`: no la revisé.

## Lo más grave

**1. La segunda vuelta que nadie recibió se marca recibida sola, con el monto de la primera (D)**
1. Vuelta 1: vendí 1 caja, $450. El dueño la recibió.
2. Ver opciones extra > Iniciar otra vuelta: subí 3 cajas, vendí 2 de contado, **$900**. Regresan 1 llena y 2 vacías.
3. Mandé el cierre: decía "Pendiente de recibir $900.00". Comprobé que no quedaba nada por subir y cerré la app. Capturas 1343, 1344.
4. El dueño no la recibió y abrió el martes 22.
- **Esperado:** pendiente de recibir, $900.
- **Pasó (D):**
  - Salió recibida sola, con **$450**.
  - La caja subió de $3,290 a $3,740, con dinero que nadie contó.
  - La venta de $900 desapareció: el lunes dice $900 en total, en vez de $1,350.
  - Quedó en 0 pendientes y **ya no se puede recibir**.
  - La bodega se quedó en 8 llenas y 38 vacías: no entraron la caja llena ni las 2 vacías.
  - No me cargó ningún faltante.
- **Riesgo:** el chofer se queda $900 y una caja, sin que la app lo reclame. No necesita hacer trampa: basta con que el dueño no reciba la vuelta 2 ese día.
- Ya van 2 de 2 veces: del 19 al 21 y del 21 al 22.
- El dueño dice que los $900 siguen guardados por dentro, así que quizá se puedan recuperar.

## Errores que siguen
1. **"Iniciar reparto" en otra vuelta** sigue sin llevar al paso del odómetro; hay que regresar a mano. Ya está en pendientes.

## Números del día
- Vuelta 1: subí 2, vendí 1 en $450, regresé 1 llena y 1 vacía. 90,900 a 90,910 km. Recibida (D).
- Vuelta 2: subí 3, vendí 2 en $900, regresé 1 llena y 2 vacías. 90,910 a 90,920 km. **Sin recibir.** Tanque 3/4, sin gasolina.
- Anotado y real iguales. Mis descuentos siguen en $1,300 en mi celular, vistos al abrir el 21.
