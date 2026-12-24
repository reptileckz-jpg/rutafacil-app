# Dueño · fin del viernes 29 de enero simulado · RF Pruebas 1.0.106

Dos choferes en ruta. Lo más grave (precio a medio escribir, tarjeta sin confirmar, pedido falso y encargado) está en el reporte URGENTE de las 03:04.

## Resultado del día
| | Declaró | Se quedó | ¿Me avisó? |
|---|---|---|---|
| Chofer (Nissan) | $662 | $798: $520 anotados como tarjeta y $278 de una caja a $2 | No. Dijo "Todo cuadra ✓" |
| Chofer Dos (Tornado) | $480 | $80 de mayoreo, $560 cobrados y puestos como fiado, 10 kg | Mayoreo sí; los 10 kg se los cobró ($180); el fiado falso no |

## (a) Huecos del chofer
1. **"Todo cuadra ✓" con una caja vendida a $2 y $520 de tarjeta sin comprobar.** En "Lo que pasó hoy en su ruta" solo sale "estuvo sin señal". Debería poner ahí ventas por debajo del costo y cobros con tarjeta por confirmar.
2. **El mayoreo no respeta la cantidad mínima.** Vendió 2 cajas a $240 sin permiso. A $200 sí lo frenó. Al dueño sí le avisa: "dejó de cobrar $80".
3. **Fiado falso.** Cobró $560 en efectivo y lo anotó a crédito. Solo llega "quedó con deuda y se fue SIN ticket".

## (b) Errores de cuentas, con su causa
4. **Abonos contados doble en el Cuadre.** Dice +$880 y su detalle suma $680 ($480 en ruta + $200 en bodega). `tema-cuadre.js:211` suma `T.ab + T.abB`, pero `T.ab` ya incluye `abB` (línea 78). El neto no cambia. *(captura 599)*
5. **Aviso falso: "El efectivo del chofer no cuadra $662. Es un error de la app".** `l5.js:82` compara `cierreRes().efectivo` (662, ya sin tarjeta) con `logCash()` (1,182, con tarjeta). Va a salir con cualquier venta con tarjeta; revisar también transferencias. *(597)*
6. **"Hoy por canal" se olvida de un chofer.** Dice $702 y se vendieron $1,742. `base-v38.html:818` (`canalCard`) usa solo `S.log`, el chofer cargado en pantalla. Además muestra el texto "El historial de ejemplo es solo de ruta". *(596)*
7. **El faltante de taras sigue subido por el viaje** (18 en vez de 7), por el "+11" explicado en el urgente.

## (c) Confuso para el dueño
8. Al registrar un abono hay dos confirmaciones seguidas ("Revisa" y "¿Seguro?"), pero nunca pregunta si fue efectivo o transferencia. Todo entra a la caja.
9. Comprar cajas vacías con la caja en negativo no avisa ni pregunta de dónde sale el dinero.
10. La transferencia marcada "No llegó" sigue en la lista del banco como "+ $260".
11. Merma dice "Sin detalle" aunque sí tiene: 5 kg de macho, podrido.
12. **Meta del mes sin proyección.** Dice "50% · vas abajo del ritmo" y "-191% de ganancia". Un señor necesita: "te faltan $14,958; son $7,479 por día" y "a este paso cierras en…". Tampoco sale en Inicio.
13. Al cambiar la meta, arriba sigue "de $0" hasta salir y volver a entrar.
14. 38 ventanas urgentes seguidas al abrir el día.
15. Los botones de clima y "Sin carburo" no cambian las horas de maduración. La temperatura sí: 41 h a 15 °C, 35 a 20, 30 a 24 y 18 a 34.

## (d) Lo que sí cuadró
- Los dos cierres, exactos. Caja −$3,637 → −$2,745, siguiendo cada movimiento: compra de cajas −$450, cierres +$480 y +$662, abono +$200.
- Cuadre del día: ventas $1,742, costo $1,818, desgaste $14.48 por 26 km, sueldos $800, merma $56.40, neto −$1,417.99. Suma exacto.
- Ventas del mes: $15,042, igual que sumar los días.
- Faltante de 10 kg cobrado a quien fue. Fruta tirada: baja el inventario y no toca la caja.
- Cobranza se entiende muy bien: cuánto deben, plazo, promesa de pago y abono. Un abono mayor que la deuda solo toma lo que se debe.
- Quejas por chofer: se guardan con cliente, tipo y nota.
- Avisó del tanque que salió más lleno de como regresó y del ticket de gasolina que no corresponde a los km.

- **ultimaFalla:** ninguna.
