# Pista: la ruta se reinicia según quién abre primero en el día (1.0.89)

Completa los urgentes `0539`, `0542` y `0552`.

| Día | Quién abrió primero | Qué pasó al abrir el dueño |
|---|---|---|
| 28 | El chofer. Ya había salido y vendido | Al chofer se le reinició la salida, la carga se descontó doble y se borraron las ventas del 27 |
| 29 | El dueño, antes de que saliera el chofer. Lo volvió a abrir después de una venta | **Nada malo:** la salida, la venta y el inventario siguieron bien |

En el 29, el día 28 además recuperó sus 2 ventas ($1,350). Antes de eso volví a recibir ese cierre y abrí la app del chofer; no sé cuál de las dos cosas lo recuperó.

**Lo que sugiere (1 caso de cada uno):** el daño lo hace la **primera** apertura del dueño en el día, cuando su celular cambia de día (`cambioDeDia`) con el chofer ya en ruta. Es el caso más común en la vida real: el chofer sale temprano y el dueño abre después.

**Prueba sugerida:** chofer con ruta iniciada y 1 venta hoy; celular del dueño con su copia guardada de ayer; abrir el del dueño. La ruta de hoy y las ventas de ayer deben quedar igual.

Otro detalle: la promesa de pago que no se cumplió el 28 ya no aparece el 29, ni al chofer ni en los avisos del dueño.
