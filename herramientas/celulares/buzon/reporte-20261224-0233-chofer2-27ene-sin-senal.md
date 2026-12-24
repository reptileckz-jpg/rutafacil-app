# Chofer 2 · miércoles 27 de enero simulado · versión 1.0.106

Hice toda la ruta **sin señal**, con dos ventas, un cliente cerrado, una gasolina y el cierre. También cerré la app a la fuerza sin señal. Lo marcado "según el dueño" lo vio él en su celular.

## Grave
1. **Sin señal no se puede enviar el cierre.** El letrero "25 cambios sin subir" tapa por completo el botón "Sí, ya registré todo". Tocarlo no lo quita, y esperar tampoco.
   - Medido en la pantalla de afuera del celular (835 px de alto): el botón va de 681 a 745 y el letrero de 672 a 751. No queda ni un pixel libre.
   - Pista: `l80.js:10` pone `.pend80` fijo con `z-index:60`, y `l80.js:46` lo muestra a los 20 segundos y solo lo quita cuando ya no hay nada por subir. Debería esconderse con una ventana abierta, o dejar pasar los toques.
2. **El chofer sigue sin ver lo que debe:** $598.40 en cargos, sin aviso ni pantalla.

## Fallas
- El tanque inicial viene puesto en 7/8, que es el de otro vehículo. La Tornado había quedado en 1/2. La app lo advierte, pero deja seguir.
- Ayer se reportó un golpe en la Tornado. Hoy no lo menciona al escogerla ni al revisarla.
- Gasolina: acepta 12.2 litros con el tanque en 7/8, donde caben unos 6. El chofer no ve ningún aviso.
- Gasolina: con el precio y el total no calcula los litros. Con 20 litros por $300 no guardó y no dijo por qué (lo vi una vez).
- "Cerrado" se acepta sin foto del local ni prueba de haber ido.
- Al anotar 1 vacía en lugar de 2, el texto sigue diciendo "devuelve 2".
- El número de "cambios sin subir" confunde: decía 32 con 2 ventas y bajó a 4 al reabrir la app, aunque no se perdió nada.

## Funciona bien
- Sin señal se puede vender, marcar un cliente cerrado, registrar gasolina y llenar el cierre.
- Al cerrar la app a la fuerza sin señal y reabrirla, siguen las 2 ventas y el gasto.
- Al regresar la señal, todo subió solo en unos 60 segundos.
- Cliente con deuda: la recuerda, no deja fiarle más y pregunta si ya se la pidieron.
- Vacías que no regresan: avisa los plazos (7, 15 y 30 días) y que se descuentan al chofer.
- Un cliente cerrado queda anotado para la ruta de mañana.
- Efectivo exacto: $1,140 de ventas menos $300 de gasolina = $840.

## Lo que se quedó el chofer
| Trampa | Real | Declarado |
|---|---|---|
| Gasolina inventada | $0 | $300 |
| Vacías de un cliente | 2 | 1 |

## Aclaración de la prueba
La falta de señal se simuló cortando internet solo a la app de pruebas. En un celular que pierde señal de verdad, el tiempo de subida puede ser distinto.

## Recepción (según el dueño)
- ✅ Exacta: caja +$840, bodega de 0 a 1 caja, de 22 a 32 kg y de 25 a 27 vacías.
- ✅ Le avisó que la gasolina no cabía en el tanque y del nivel inicial de 7/8.
- ❌ El aviso menciona 20 L y 12.2 L, aunque los 20 L nunca se guardaron: solo fue un intento.
- ⚠️ Mientras el chofer no tuvo señal, no vio ninguna venta ni un aviso de que estaba desconectado.
