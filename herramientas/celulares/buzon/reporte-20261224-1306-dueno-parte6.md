# Reporte del DUEÑO, parte 6: salir a repartir, cobranza y cierre atrasado

Redmi · RF Pruebas 1.0.110 · lunes 8 y martes 9 de febrero de 2027 (simulados) · 0 fallas de sistema (`ultimaFalla` vacía en todos).

## Graves

**1. Recibir un cierre de otro día borra fruta de la bodega (cada vez que se abre).**
- Pantalla: Rutas > "Cierre del lun 8 feb" > **Recibir su cierre**.
- Pasos: 1) el dueño reparte con 4 cajas y 20 kg, vende 2 cajas y manda su cierre; 2) la bodega sube bien a 9 maduras y 260 kg; 3) cambia el día sin recibirlo; 4) el martes toca "Recibir su cierre"; 5) toca "Salir sin recibirlo"; 6) lo abre otra vez y lo recibe contando 2 cajas y 20 kg.
- Esperado: 9 cajas y 260 kg en todo momento.
- Pasó: al abrir, 7 y 240. Al salir **no se regresa**. Al abrir otra vez, 5 y 220. Al recibir, 7 y 240: **faltan 2 cajas y 20 kg** que sí están en la bodega. Cada entrada y salida quita otro tanto.
- Causa probable: `tema-rutadia.js`, `atrasAbre93` carga `e.pack` con el movimiento todavía sin descontar; el descuento cambia `S.inv`, pero `atrasSale93(false)` no lo deshace ni guarda la marca `regMov` en `e.pack`.
- Falta probar: si pasa igual con el cierre atrasado de un chofer. Capturas 1023 a 1025.

**2. El cliente propio del dueño se pierde al armar su ruta.**
- Pantalla: Inicio > Salir a repartir > "Los que no tienen chofer (1)" > "Te pasas hoy 1".
- Esperado: que ese cliente quede en la ruta. Pasó: la ruta queda con 0 clientes, y al volver a entrar ya no deja escogerlo.
- Causa probable: `tema-reparto47.js`, `guardar()` pone `S.admRep85` antes de llamar a `rep47Lleva(d)`; ya no cuenta como "sin chofer" y no se aplica.
- Salida mientras tanto: "+ Pedido de un cliente" sí lo mete. Capturas 994 a 999.

## Medianos

**3. El aviso de una promesa de pago queda hasta el final.** El día prometido, el aviso es el **106 de 106** pendientes. No sale en Inicio ni en los urgentes; solo se ve en Clientes > Cobranza. Esperado: en Inicio, ese día. Capturas 1021 y 1022.

**4. El abono de un cliente no pregunta si fue efectivo o transferencia.** Clientes > ficha > Cuenta > Registrar abono: siempre entra al efectivo de la caja. Si pagó por transferencia, caja y banco quedan mal los dos. Captura 1016.

**5. "Primera compra: de contado" no se respeta.** Al cliente nuevo le sale ese letrero, pero "A crédito" guarda $560 fiados sin avisar ni pedir confirmación. Capturas 1004 a 1006.

**6. Verificación sin costo:** se marca hecha y no queda gasto ni lo pregunta. Capturas 985 y 986.

**7. Editar cliente** acepta un teléfono de 3 números y un horario de 18:00 a 09:00; el historial no dice qué cambió. Capturas 989 y 990.

**8. Por confirmar (pasó una vez):** después de "Seguir con la ruta" en la nota, se abrió Google Maps hacia el cliente **que ya se había entregado**. No lo he repetido.

## Lo que confunde a un señor de 50 años

9. "Tienes 65 avisos urgentes": con tantos, ya ninguno es urgente.
10. Clientes abre con 23 pendientes; varios son de clientes que **ya no deben**, y uno dice "quedó con deuda de **$0**".
11. Al dueño le hablan como empleado: "a los 30 días se descuentan de tu sueldo", "le avisamos al administrador", "Carga lo que te diga el administrador".
12. El aviso de "esta vuelta sale con pérdida" le sale después de haber salido.
13. Al recibir dice "Cargó más en bodega 4 cajas · 10 kg", pero fue su única carga y llevaba 20 kg.

## Lo que quedó bien

- **Cierre del dueño:** $560 vendidos menos $560 fiados = $0; regresaron 2 cajas y 20 kg exactos.
- **Ganancia:** −$33.07 en esa venta (se vendió a $280 lo que costó $296.53). Correcto.
- **Cobranza:** cuánto deben, quién, desde cuándo y cuándo vence. Muy clara.
- **Abono:** no acepta más de lo que debe, enseña el resumen, confirma y se puede deshacer. De $560 a $400, y la caja subió $160.
- **Promesa de pago:** se guarda con día y cantidad, y la baja a lo que en verdad debe.
- **Estado de cuenta del cliente:** compra, abono y saldo correctos (leído en la app; no se mandó).
- **Ubicación del cliente:** pide confirmar que de verdad estás ahí.
- **Cambio de día:** caja, banco, bodega y deudas iguales, y el neto del lunes no cambió.
