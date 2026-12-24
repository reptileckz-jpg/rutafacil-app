# Reporte del DUEÑO · parte 14 · fin de marzo y crédito de la moto (1.0.112)

Celular del dueño, del 26 de marzo al 2 de abril de 2027 simulados. 0 fallas en el estado de la app.

## Errores, del más grave al menos grave

1. **Pagar una mensualidad no pregunta de dónde sale y deja la caja en negativo.**
   - Pantalla: Más → Vehículos → la moto → Crédito → Pagar mensualidad.
   - Pasos: con $1,102.04 en caja y $5,269.46 en banco, pagar $3,300.
   - Esperado: "¿Efectivo o banco?" y aviso de que el efectivo no alcanza.
   - Pasó: solo pide confirmar y la caja queda en −$2,197.96. Es el mismo caso que pagar sueldos sin efectivo (parte 10); revisar todos los botones de pago.
   - Se puede arreglar a mano en Gastos → Transferencia: caja $1,102.04 y banco $1,969.46, exactos. Capturas 1222, 1223.

2. **Hay gasto de taller que no aparece en ninguna ganancia.**
   - Pantalla: Cuadre → Mes → marzo.
   - Pasó: dice que $720 de vehículos "se pagan del fondo del desgaste; no se restan otra vez". Pero el desgaste de todo marzo fue de $6.24 (16 km). Quedan $713.76 que salieron de la caja y no bajan la ganancia.
   - Esperado: restar lo que el fondo no alcanzó a cubrir, o decir "el fondo no alcanzó: faltan $713.76". Captura 1218.

3. **Cerrar el mes no revisa lo pendiente.**
   - Pantalla: Más → Gastos → Cerrar marzo.
   - Pasó: solo enseña "Gastos: 15 · $21,769". No avisa que hay $350 de una ruta sin recibir (debían entregar $730, se recibieron $380) ni sueldos de marzo sin pagar. Tampoco enseña cuánto se ganó o perdió.
   - No lo cerré. Capturas 1216, 1217.

## Lo que confunde a un señor de 50 años

- Al contar la bodega **sobraron** 6 cajas y las causas que ofrece son de faltante: "Se echó a perder", "Venta que no se registró". Falta "Regresó de una ruta y no se anotó". Captura 1211.
- En "Contar bodega" no se pueden contar las cajas vacías; están en otra parte.

## Lo que salió bien

- Marzo cuadra: la suma de los 31 días da lo mismo que el mes (−$29,436.82).
- Conteo con diferencia grande: obliga a contar dos veces, pide la causa y la explicación, y queda en el historial. No inventó merma.
- Crédito de la moto: avisa el día exacto, el saldo baja de $36,000 a $33,240 (interés de $540), la siguiente es el 2 de mayo y termina en marzo de 2028.
