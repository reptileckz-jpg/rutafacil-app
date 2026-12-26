# Dueño, parte 102 · sábado 21 de agosto simulado · día de pago · 1.0.133

Nota: esto es de la 1.0.133. La 1.0.134 la empiezo a probar el lunes 23.

## Fallas, de más a menos grave
1. **La comisión de las ventas recuperadas se paga dos veces.** Pagué la semana completa (934.44) y enseguida salió "Comisión que faltó de la semana pasada $20" y "A pagar $20". Son las dos ventas que se recuperaron el 17 (sin señal y app cerrada al guardar), y su comisión ya iba en el pago.
   - Causa: esas ventas no traen `id`. `comPag86.ids` no las puede guardar y `comFalta86` (`tema-buzon86.js`, sección 61) las toma como no pagadas.
   - Ojo: el arreglo 6 del bloque 106 les pone `cn`; también necesitan `id`, y hay que cubrir las que ya existen sin él (se puede usar `_k`).
2. **Ese renglón confunde.** Antes de pagar salía *debajo* del total (934.44), como si faltara sumarlo, aunque ya iba incluido en los 184.44 de comisión. Captura 2197.
3. **El recibo no explica el descuento.** Dice "Faltantes de efectivo − $450"; debería decir "Transferencia que no llegó, 17 ago". También repite "Total a pagarle" y "Total pagado". Captura 2199.
4. **Tres URGENTES por una sola salida con pérdida:** "quiere salir… Contesta" (ya se había ido), "salió con pérdida sin tu respuesta" y "salió con 1 caja: la vuelta sale con pérdida".
5. **Diseño:** en la nómina, 184.44 y 20 quedan fuera del margen de los demás números. Captura 2197.
6. "Tenías algo a medias" al desbloquear, sin haber dejado nada pendiente.
7. "Sacar: ya está maduro" con 23 de 25 horas no avisa que faltan 2.
8. Hay dos pantallas para cobrar lo mismo con nombres distintos: ficha → Cuenta ("Registrar abono") y Crédito ("Registrar pago"). La de Crédito está bien hecha; sirve de modelo para arreglar los botones letra por letra de la ficha (parte 101 #3).
9. Más sobre el sueldo del viaje contado dos veces (parte 100 #3): en la nómina sale "Viajes de carga (1 × $0)", o sea que los 171 que se metieron al costo no se le pagan a nadie.

## Bien
- ✅ Salir con pérdida sin respuesta: a los 9:26 no deja, a los 10:02 sí. El cuadro rojo se quita.
- ✅ Nómina: 1,200 + 184.44 − 450 = 934.44, igual a la cuenta del chofer. Caja 11,370.59 → 10,436.15.
- ✅ Renta de 1,500 desde la caja, y dos vueltas del chofer: exacto.
- ✅ Botones con palabras partidas: revisé 9 pantallas principales y la ficha del cliente con letra normal. Solo falla ficha → Cuenta.

ultimaFalla: ninguna.
