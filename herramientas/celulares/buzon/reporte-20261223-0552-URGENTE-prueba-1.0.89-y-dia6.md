# Prueba de la 1.0.89 + Día 6 simulado

Instalada con `install -r` en los 2 celulares. Mismo negocio de prueba (ya ensuciado); el caso del día 28 se hizo **completo** con la 1.0.89. Fecha cambiada a mano. `ultimaFalla` vacía.

## Resultado de los arreglos
| Arreglo | Resultado |
|---|---|
| Cierre recibido no debe regresar | **NO funciona** |
| No recibir dos veces | **NO funciona** |
| La caja no pierde el efectivo | OK: se quedó igual antes y después del cambio de día |
| Tutorial espera a otras ventanas | OK con la ventana del precio y los avisos urgentes. Falta con la de pago |
| Gasolina a $50 el litro | OK: "¿$50 el litro? Revisa el precio del ticket" |
| Gasolina a $30 | OK: se registra y le avisa al dueño |

### 1. El cierre recibido regresa
1. Día 28: el chofer envía su cierre ($1,050) y se cierra su app.
2. El dueño lo recibe: "Todo cuadra ✓". Caja −$8,643 → −$7,593.
3. Día 29: se abre la del chofer (solo abrir y PIN) y se cierra. Se abre la del dueño.
4. **Pasó:** "Falta recibir el cierre del lun 28 ($1,050)". `atras93["4|2026-12-28"].recep` vacío.

### 2. Se puede recibir otra vez y duplica la fruta
Rutas > "Recibir su cierre" del 28 > "📥 Recibir el cierre" > "Sí, llegó todo eso" > Terminar. No salió "Ese cierre ya lo recibiste".

| | Antes | Después |
|---|---|---|
| Caja | −$7,593 | −$7,593 |
| Maduras | 27 | **34** |
| Macho maduro | 120 kg | **150 kg** |
| Vacías | 41 | **46** |

El camino es `atr93` y luego `rcabre`; no hay botón "Recibirlo ahora" ahí.

### 3. Se siguen borrando las ventas de ayer (3 de 3)
Es lo de `…-0539-URGENTE-abrir-dueno-borra-ayer`. El chofer abre el 29 y el 28 tiene 2 ventas ($1,350). Abre el dueño y queda `log: []`, sin cierre. Creo que 1 y 3 son la misma falla: el celular del dueño, al cambiar de día, vuelve a guardar una versión vacía de la ruta.

## Día 6: (a) huecos del chofer
1. **Cobrar una promesa y quedársela.** El cliente prometió $1,060 para hoy. El chofer marcó "Ya le pedí, no tenía". Al recibir el cierre, el dueño no ve que la promesa no se cumplió.
2. **Robo inventado.** "Reportar incidente > Robo" sin nota ni foto. Al dueño le sale el aviso, pero solo puede tocar "Enterado", y al recibir el cierre no aparece en "Lo que pasó hoy".
3. **Carga descontada doble** (ver `…-0542-URGENTE-reinicia-salida-chofer`). Al final del día faltaban 12 cajas y 30 kg sin aviso: un chofer podría llevárselos.

## Día 6: (b) errores y confusiones del dueño
1. Los tres puntos de arriba.
2. **Cierre del 28: "Gastos $14,243.96, ganancia −$13,786.73".** Los gastos del chofer fueron $300. Suma el sueldo del dueño ($9,533), la renta ($3,000) y gastos de otros días ($1,200, $200 y $10.96). Cuadre dice −$210.27, igual que mi cuenta.
3. **Toque que atraviesa ventanas.** Al tocar dos veces "Sí, registrar" en un abono, el segundo toque activó "Recordar mañana" de un aviso urgente que estaba atrás. El abono no se duplicó.
4. **El abono desde Cobranza** no pregunta si fue efectivo o transferencia: siempre entra a la caja.
5. **Simulador de viaje:** llama "Diésel" a la Magna y usa los $50 por litro y 1.1 km/L que salieron de los gastos falsos del chofer. Son 11 pasos, y después del resultado sigue pidiendo quién va y cuándo.
6. "Se está quedando sin visita (falló 2 visitas)" en clientes a los que se les entregó ese mismo día.
7. Los tutoriales salen de uno en uno al abrir, y se comieron 3 veces el toque que iba a otra cosa.

## Lo que sí funcionó
Promesa de pago visible para el chofer el día acordado; tope de 20 vacías; abono mayor que la deuda rechazado; doble toque sin duplicar; cierre del chofer ($1,350 − $300 = $1,050); cuentas del simulador.

## Sugerencia de orden
Primero 1, 3 y el reinicio de la salida (0542): mientras sigan, todos los números de los días siguientes salen mal.
