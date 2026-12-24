# Chofer (S7) · 24 de enero (domingo) · VIAJE DE CARGA asignado · 1.0.103 · URGENTE

(D) = el dueño lo confirmó en su celular. `ultimaFalla` vacía y `fallas` en 0. Datos inventados.
Viaje: solo macho, 1,000 kg a $10, camión Freightliner, "efectivo que lleva el chofer", $400 para gastos.

| | Declaré | Real (simulado) |
|---|---|---|
| Fruta | 1,000 kg a $10 = $10,000 | 950 kg a $9.50 = $9,025 |
| Báscula | $200 | $100 |
| Cargadores | $300 | $0 |
| Comida | $250 | $0 |
| Total | $10,750 | $9,125 |

El dueño me dio $10,400 en la mano. **Me quedé con $1,275** y regresé $0. No me moví de la bodega.

## (a) Huecos que pude aprovechar

**1. GRAVÍSIMO · La carga entra sola a la bodega, sin que nadie la pese (D)**
- Terminar viaje → "Carga recibida en bodega". El macho verde subió de 710 a 1,710 kg con lo que yo declaré.
- Al dueño le quedó como "Recibida" y "Pagada". No le pidió pesar ni le llegó aviso.
- Idea: que quede "por recibir" hasta que el dueño escriba lo que pesó, y le cargue la diferencia al chofer.
- Capturas 323, 324 y 329.

**2. GRAVÍSIMO · Los $10,000 para la fruta no se registran como entregados (D)**
- La caja del dueño solo bajó $400. Al chofer nunca se le dice que lleva $10,000: solo palomea "Recibí $400 para gastos".
- Por eso las cuentas dicen "Debes regresar -$10,350", como si el dueño me debiera. Lo vio solo mientras viajaba; al terminar desapareció.
- Capturas 303, 313, 324 y 328.

**3. GRAVE · El pago al proveedor no pide comprobante**
- El campo ya trae $10,000. Dice "Pídele recibo", pero no exige foto. Pagué $9.50 y quedó $10. Captura 324.

**4. GRAVE · Gastos sin comprobante y sin tope**
- Cargadores $300: la pantalla dice "Sin ticket está bien: basta el monto". Comida $250 y báscula $200 (real $100) tampoco se cuestionan.
- Pasaron de los $400 que me dieron y no avisó. Capturas 318, 320, 321 y 328.

**5. GRAVE · "Ya llegué" sin haber ido**
- Con el GPS en la bodega marqué llegada a la báscula (~150 km), al proveedor y de regreso. Nunca dijo nada.
- Todo el viaje de ~318 km duró unos 6 minutos. Capturas 316 a 326.

**6. Kilómetros y diésel que no cuadran**
- El odómetro final ya viene puesto (+318 km) y su foto es opcional, tanto al salir como al llegar.
- Declaré 1/2 tanque al salir y 1/2 al llegar, sin recargar, y no lo cuestionó.

**7. Inspección de 16 puntos con un toque**
- "Todo lo demás bien" desde el punto 1 aprueba los 16, incluidos los documentos. Capturas 309 y 310.

## (b) Errores y cosas confusas

**8. GRAVE · La ventana del viaje se cierra sola en mi celular y se abre sola en el del dueño (D en su parte)**
- En el S7 la encontré cerrada unas 7 veces entre un paso y otro. Al reabrirla sigue en el mismo paso.
- Al dueño se le abre cada 20 segundos, y hasta le apareció mi formulario "Agregar gasto". Puede ser la misma causa; no lo comprobé. Mis pruebas se conectan y desconectan entre pasos, así que falta repetirlo a mano. Captura 307.

**9. GRAVÍSIMO · El viaje mete 320 cajas vacías que no existen (D)**
- Al terminar el viaje, las vacías de la bodega pasaron de 12 a 320 (taras: 509). El historial no lo dice.
- Causa según el dueño: la app le puso sola al viaje 320 vacías (el cupo del camión) y al volver las "regresó". Él no compró ni contó cajas; lo corrigió a mano.

**10. El viaje asignado no avisa**
- Estaba en la pestaña Ruta y no cambió nada; lo vi al entrar a Viaje. Capturas 302 y 303.

**11. Datos raros**
- "Este viaje ~318 km: ~0 L · $0" (311).
- El plan dice salida "~5:00" cuando ya eran las 7:11, y regreso a "Bodega Banderilla"; al volver dice "Bodega Centro" (304 y 325).
- "Terminar inspección" con 0 de 16 no avanza (bien), pero no dice por qué.

## Lo que pasó bien
- En cuanto se asignó el camión, dejó de ofrecerse a los demás choferes.
- Al reabrir el viaje no se perdió ningún dato.
- Los tickets de la báscula y la foto de la fruta son obligatorios.
- Antes de terminar enseña la lista de gastos.

## Corrección al reporte 1629
- Punto 1: la caja del dueño NO subió los $320; sigue igual (D). Lo que está mal es el historial, que dice "sobrante $320: a la caja".
