# Chofer (S7) · viernes 30 de julio de 2027 · 1.0.128 · Transferencia sin comprobante; girado no se puede trabajar

Fecha simulada solo dentro de RF Pruebas. Precio: $450 caja. Con señal, día honesto. (D) = lo vio el dueño. `ultimaFalla`: no la revisé.

## Resultado
- El dueño recibió exacto: $675, 3 llenas, 5 kg y 3 vacías. Bodega: 17 llenas, 15 kg y 121 vacías (D).
- **Las dos transferencias sí le salieron para confirmar.** Dijo "Sí llegó" a la de $450 y "No llegó" a la de $225, como prueba; la segunda queda como faltante del chofer (D). El 31 reviso qué aviso me sale.

## Errores
**1. Con el celular girado, la pantalla de Entrega casi no se puede usar**
- Pasos: girar el S7, Venta rápida.
- Pasó: el encabezado, la barra "A cobrar / Siguiente" y el menú de abajo dejan libre una franja de 63 de 336 puntos. La barra cubre los campos de cajas y kilos, y en el paso 2 el cobro. Hay que mover la pantalla a ciegas.
- En el paso 6 del Cierre, el menú cubre el botón "Atrás" y parte de "Enviar cierre" hasta que mueves la pantalla.
- Capturas 1928, 1929, 1930, 1934.

## Cosas confusas
1. **La transferencia no pide ninguna prueba.** Solo dice "Revisa que te enseñe el comprobante": no pide foto ni folio. Además, la ventana "¿Guardar la entrega?" dice "Pagó $450" sin aclarar que fue por transferencia; un toque equivocado no se nota. Capturas 1918, 1921.
2. **Las vacías de más se corrigen solas.** Escribí 4 y la app lo cambió a 1 sin explicar por qué. Si el cliente de verdad regresa 3 cajas viejas, el chofer no tiene dónde anotarlas. Captura 1925.
3. **Entrega empezada y app cerrada antes de guardar:** al volver sale en blanco y no avisa que se dejó a medias. Los números no se dañan. Capturas 1919, 1920.

## Ya funciona
1. **Pago mixto:** $225 en efectivo y $225 por transferencia. El cierre lo separa: "Transferencias (van al banco) − $675", "Debes entregar $675". Capturas 1924, 1932.
2. Cerrar antes de guardar no crea ventas ni mueve cajas.
3. Letra grande de la app, en vertical: no encontré textos cortados en Cierre.

## No probado
- La letra grande de Android: cambiarla puede reiniciar la app con la fecha real.

## Números del día
- Salí con 6 cajas y 5 kg. Vendí 3 cajas ($1,350): $675 en efectivo y $675 al banco. Regresan 3 cajas, 5 kg y 3 vacías.
- 91,445 a 91,465 km. Tanque 3/4, sin gasolina. Ganancia del chofer según la app: $230. Anotado y real iguales.
