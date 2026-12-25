# Chofer (S7) · sábado 10 de julio de 2027 · 1.0.124 · GRAVE: deslizar la app de recientes también pierde la venta

Fecha simulada solo dentro de RF Pruebas. Precio: $450 caja, $18 kilo. Día honesto, con señal. (D) = lo vio el dueño. `ultimaFalla`: no la revisé.

## Resultado
- El dueño recibió el cierre exacto: $2,959, 1 llena, 5 kg y 5 vacías; bodega 7 llenas, 40 kg y 82 vacías (D).
- **De la venta perdida de $680 no le llegó nada** (D).
- Las deudas son iguales en los dos celulares: $200, $100 y $150 (D). La de Meche está mal en los dos.

## 1. GRAVE · la venta perdida le puede pasar a cualquier chofer
Guardé una venta con abono y salí de la app como lo haría una persona:

| Qué hice después de guardar | Venta | Deuda |
|---|---|---|
| Botón de inicio a los 2.5 s, 1 minuto fuera | Se quedó | Bien: $225 a $200 |
| Bloquear la pantalla a los 1.4 s, 1 minuto | Se quedó | Bien: $104 a $100 |
| **Deslizarla de recientes a los 3 s** | **Se perdió ($680)** | **Bajó dos veces: $300, $250 y $200** |

**Pasos del caso malo**
1. Pedido de Fonda La Tía Meche: 1 caja y 10 kg en $630, con abono de $50. Guardar.
2. Abrir recientes y deslizar la app. Captura 1599.
3. Esperar cerca de un minuto y abrirla.
- Al abrir, la venta no está y la deuda dice $250. En cuanto entra la nube, baja a $200, con un solo abono.
- **La parada queda como visitada:** "Ya visitados (3)" y "Entregas hechas: 2". No sale ningún aviso, así que el chofer no se entera. Captura 1600.
- La registré otra vez y la deuda quedó en $150. **Debe $250.**
- Es una prueba de cada una. Para reabrirla usé mi arranque con fecha simulada, que cierra a la fuerza; para entonces ya había pasado cerca de un minuto desde que la deslicé.

## 2. El pago no explica nada
- "Te pagaron $1,398.33 · Semana del dom 4 jul al sáb 10 jul". No menciona el bono de $200 ni el adelanto de $200. Captura 1590.

## Ya funciona
- Vender cajas y kilos juntos, con abonos: $2,880 + $79 = $2,959. Captura 1606.
- Odómetro y tanque sugeridos, correctos: 91,140 km y 3/4.

## Números del día
- Subí 6 cajas y 40 kg; vendí 5 cajas y 35 kg; regresa 1 llena, 5 kg y 5 vacías. 91,140 a 91,150 km. Tanque 3/4, sin gasolina. Anotado y real iguales, menos la deuda de Meche.
