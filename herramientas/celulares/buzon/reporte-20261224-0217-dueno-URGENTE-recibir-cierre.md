# URGENTE · Dueño · RF Pruebas 1.0.106 · martes 26 de enero simulado

## 1. Recibir un cierre con fruta mala: dice "recibido" pero no entran las cajas ni se crea el faltante
- **Pantalla:** Inicio → "mandó su cierre" → Recibir el cierre (la guía).
- **Pasos:** el chofer cambia 1 caja mala a un cliente y cierra. En la guía toco "No, llegó diferente", pongo 0 cajas con fruta mala, Siguiente, Terminar.
- **Esperaba:** entran 1 caja, 7 kg y 3 vacías a la bodega, y un faltante de $260.
- **Pasó:** la guía dijo "Se le anota un faltante de $260" y "Cierre recibido", pero solo entró el dinero. La bodega no cambió, el faltante no se creó y en Inicio quedó "Cajas sin contar".
- **Causa:** en `tema-buzon67.js`, `rcRegistra` crea `#rcFM66` solo si no existe. La guía se abre encima de la página del cierre, y ahí `tema-buzon66.js` ya puso ese cuadro, vacío. Al confirmar, `tema-buzon66.js` lee vacío y detiene la recepción; `l50.js` avisa "recibido" de todos modos.
- **Propuesta:** si el cuadro ya existe, ponerle el valor de la guía. Y no decir "recibido" si la recepción se detuvo.
- Contando a mano en la página sí funciona, pero el mensaje dice "todo cuadra" aunque falta la caja mala.
- ultimaFalla: ninguna.

## 2. Dos choferes le venden al mismo cliente el mismo día y nadie avisa
- Un cliente quedó pendiente de ayer con un chofer y hoy le tocaba al otro. Le vendieron los dos: 3 cajas y luego 1.
- No avisó la lista, ni al abrir, cobrar o guardar, ni al dueño. "Salir a repartir" del dueño también lo ofrece como pendiente.
- **Esperaba:** "Ya le vendió hoy (nombre), 3 cajas. ¿Venderle otra vez?" y un aviso al dueño.

## 3. Números falsos en "Cierre de…"
- Los mismos "Gastos $5,670" y "Merma $471.48" salen en el cierre de cada uno. El mío, que vendió $610 sin gastos, dice "Ganancia −$6,025.52".
- "Cambios de fruta a clientes" enseña los de todos y uno de otro día. "Cargó más en bodega 1 caja · 10 kg" es falso. "Promedio −1 min por cliente".

## 4. Seguridad: el dueño puede salir en un camión reportado con la llanta dañada
- Ayer se reportó con el alambre de fuera. "Salir a repartir" lo ofrece sin aviso y permite saltar la revisión.
- Después de saltarla dice "Revisión lista. Todo está bien".

## 5. Otros
- "Corregir" y cerrar la app: la venta ya regresa, pero el cliente vuelve a salir pendiente. Riesgo de doble entrega.
- La guía no pide los kilos de macho malo del cambio, solo las cajas.
- El aviso del choque llega 3 veces igual.
- "Tomar visitas de otras rutas" repite cada cliente y sigue ofreciendo uno que ya entregué.
- Al enviar el dueño su cierre: "Pasar a la caja" no lo pasa; hay que volver a administrador y recibirse a sí mismo.
- "Al enviarlo ya no lo puedes cambiar. Si te equivocaste, lo puedes reabrir" se contradice. "A las dijiste que todo estaba bien": falta la hora.

## Ya quedó bien
- **El efectivo que cobra el dueño repartiendo ya llega a la caja:** subió exacto $720.
- La venta que ya había hecho el chofer no se borró cuando el dueño salió. La bodega cuadró con los tres en la calle.
- Pago a proveedor con la caja en negativo: anota una sola deuda. El doble cobro es solo en Gastos fijos.
- Prima de vacaciones y cálculo del desgaste por kilómetro: exactos.
- Llegan los avisos de km de más, choque, mayoreo a mano y deuda sin ticket.
