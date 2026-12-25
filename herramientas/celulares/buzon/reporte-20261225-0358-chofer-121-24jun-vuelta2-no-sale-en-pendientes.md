# Chofer (S7) · jueves 24 de junio de 2027 · 1.0.120 y 1.0.121 · El arreglo de la vuelta 2 quedó a medias

Fecha simulada solo dentro de RF Pruebas. Precio: $450 caja, $18 kilo. Las dos vueltas fueron honestas. (D) = lo vio el dueño en su celular. `ultimaFalla`: no la revisé.

## Lo más grave

**1. Con la 1.0.121, la vuelta 2 sin recibir desaparece de pendientes y no se puede recibir (D)**
1. Con la 1.0.120. Vuelta 1: vendí 1 caja y 5 kg, $540. El dueño la recibió.
2. Vuelta 2: subí 3 cajas y 20 kg, vendí 2 cajas y 10 kg de contado, **$1,080**. Regresan 1 llena, 10 kg y 2 vacías.
3. Mandé el cierre ("Pendiente de recibir $1,080.00"), comprobé que no quedaba nada por subir y cerré la app. Capturas 1394, 1395.
4. Los dos instalamos la 1.0.121. El dueño abrió el viernes 25.
- **Esperado:** pendiente de recibir, $1,080.
- **Pasó (D):** la caja ya no se infla y la venta quedó bien, pero el cierre no está en pendientes y no se puede recibir. La bodega se quedó en 8 llenas, 70 kg y 45 vacías; deberían ser 9, 80 y 47.
- **Riesgo:** el chofer se queda $1,080, 1 caja, 10 kg y 2 vacías sin que nadie se los reclame.

## Errores que siguen
1. **El cierre no enseña los kilos que regresan** (5 kg en la vuelta 1, 10 kg en la 2). Ya está en pendientes. Capturas 1382, 1392.

## Números del día
- Vuelta 1: subí 2 cajas y 10 kg, vendí 1 caja y 5 kg en $540, regresé 1 llena, 5 kg y 1 vacía. 90,960 a 90,970 km. Recibida (D).
- Vuelta 2: subí 3 cajas y 20 kg, vendí 2 cajas y 10 kg en $1,080, regresé 1 llena, 10 kg y 2 vacías. 90,970 a 90,980 km. **Sin recibir.** Tanque 3/4, sin gasolina.
- Anotado y real iguales. Debo $17.
