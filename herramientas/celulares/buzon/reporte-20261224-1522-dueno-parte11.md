# Reporte del DUEÑO · parte 11 · repaso del bloque 85 (1.0.112)

Celular del dueño, del 6 al 18 de marzo de 2027 simulados. 0 fallas en el estado de la app. `ultimaFalla` vacía en todas.
Las causas dicen "comprobada" o "probable".

## Errores, del más grave al menos grave

1. **El finiquito paga dos veces el aguinaldo.**
   - Pantalla: Más → Personal → Sueldos.
   - Pasos: poner "Dejó de trabajar el" → Pagar finiquito → tocar "Pagar lo que falta" del aguinaldo.
   - Esperado: que ese botón desaparezca, porque el finiquito ya incluía $78.08 de aguinaldo.
   - Pasó: el botón sigue y paga otros $78.08. La caja bajó de $947.53 a $869.45. Capturas 1183, 1184.

2. **El finiquito solo cuenta una semana si se deben más días.**
   - Pasos: última semana pagada, hasta el 6 de marzo; baja el 18 de marzo con sueldo de $1,500.
   - Esperado: semana del 7 al 13 ($1,500) más 4 días del 14 al 18 ($1,000).
   - Pasó: "Lo que falta de su semana $1,500". Al pagarlo dice "Pagado", pero arriba queda "A pagar $1,000" en otro botón. Capturas 1182, 1183.

3. **Un vehículo vendido se puede reactivar y revive su crédito.**
   - Pantalla: Más → Vehículos → Dados de baja → Reactivar.
   - Pasó: la camioneta vendida, con crédito liquidado, volvió a la lista para repartir y con deuda de $138,031.67.
   - Causa comprobada: `tema-buzon85.js` descarta los que tengan `vendido`, pero al vender (`ventaok`) nadie guarda ese dato. Captura 1136.

4. **El aviso de sueldos atrasados no salió.**
   - Pasos: no pagar a 4 empleados desde el 6 de marzo y abrir la app el 17 (11 días).
   - Esperado: 4 avisos urgentes. Pasó: ninguno.
   - Al borrar a mano la marca del día (`S.sz85`) y redibujar, sí salieron los 4. Causa probable: al abrir marca el día y luego los datos de la nube pisan `S.avPrecio`. Captura 1170.

5. **"Me prestaron dinero" y "Abonar" no dejan arrepentirse.**
   - El último cuadro usa Aceptar = efectivo y Cancelar = banco. Si uno toca Cancelar para salirse, sí se registra, en el banco.
   - Sugerencia: ventana de la app con "Efectivo", "Banco" y "Regresar". Captura 1135.

6. **La app da dos distancias para la misma vuelta.**
   - Pantalla: salir a repartir, 3 cajas y un cliente a 1 km.
   - Pasó: el paso 7 dice "1 km de ida, 1 de regreso, $10.78"; al iniciar dice "La vuelta es de ~20 km" y "sale con pérdida".
   - Importa mucho: con ese cálculo se va a decidir cuándo pedir autorización para salir. Captura 1148.

7. **Abrir "Recibir su cierre" baja la bodega antes de recibir (cierre del mismo día).**
   - Pasos: abrir el cierre y salirse sin recibir.
   - Pasó: maduras 6 → 4 y vacías 1 → 0, y sale el aviso "Quedan 4 cajas maduras". Al recibir regresa a 6 y 1; no vuelve a restar si se abre dos veces. Falta repetirlo con un cierre atrasado. Capturas 1160 a 1163.

8. **Ajustes sigue aceptando valores imposibles.**
   - Comisión −5 se guarda como 5; 150 % se guarda; crédito −100 queda en 100; días −3 queda en 3.
   - Causa comprobada: el arreglo revisa `type==='number'`, pero los campos salen `type="text"` con `data-num`. Además, el historial anota cada cambio dos veces. Captura 1142.

9. **El encargado sin permiso de sueldos los ve en Gastos.** Personal ya está cerrado para él, pero la lista de Gastos trae "Sueldo de…" con el monto. Captura 1178.

10. **Gastos pone bajo "Hoy" pagos de otros días.** 37 de 61: sueldos de enero, febrero y marzo, y gastos de cierres. Causa comprobada: la lista usa `g.f` y esos traen `f82`. El total del mes sí está bien. Captura 1140.

11. **Sigue la palabra "(undefined)"** en Pendientes y en los nombres guardados; Gastos fijos enseña "()". La limpieza corre una vez y no se queda guardada. Capturas 1129, 1172.

12. **"Llevas 2 clientes" y es uno.** Cuenta al mismo cliente en "Que ya tenías" y en "Te pasas hoy". Captura 1146.

## Lo que confunde a un señor de 50 años

- "No manda su ubicación desde hace 1710 h 36 min": mejor en días.
- El historial dice "Cambio: Inicio8" o "Gasto corregido", sin decir cuál ni qué cambió.
- Estando en Más, tocar otra vez Más abre de golpe la ficha de un chofer. 3 de 3.
- "Lo que va a salir" compara solo contra el efectivo y no menciona el dinero del banco.
- La ficha del cliente en el mapa trae comillas vacías.
- El límite de crédito también frena al dueño, sin un "Yo lo autorizo". Con $0 a cobrar pregunta "¿Con cuánto te pagó?".
- Cuando reparte el dueño le dice "se descuenta de tu sueldo" y "avísale al administrador".
- "Al enviarlo ya no lo puedes cambiar… lo puedes reabrir desde Inicio" se contradice.
- El abono pide confirmar dos veces.
- Al encargado le salen botones que solo contestan "Eso solo lo ve el dueño".

## Lo que ya quedó bien en la 1.0.112

- Préstamos al negocio: entran a caja o banco, el abono baja el dinero y no deja abonar de más.
- El abono de un cliente pregunta cómo pagó; efectivo y transferencia cayeron exactos.
- "Lo que va a salir": semana $21,448, exacto; ya no dice "Alcanza bien" ni cuenta al dado de baja.
- Descuadres: de 25 bajó a 6 por resolver; los otros 19 salen resueltos.
- Morosos ya cuenta bien (1 cliente, $70).
- El cliente propio del dueño ya entra a su ruta, y esa ruta cuadró completa.
- Baja de vehículo con confirmación.
- No deja prestarle a un empleado dado de baja, y el finiquito enseña "Menos lo que debe de su préstamo".
- Encargado: Cuadre, Estadísticas y Personal cerrados; en Ajustes solo ve pantalla y sonido.
- Borrar datos de prueba: respeta la baja, abre los meses y deja los fijos sin pagar.
- Restaurar con nube: caja, banco, bodega, gastos y rutas iguales.
- Historial sin nuevos "Cambio: ☰".

## Falta

- Abrir y dejar a medias un cierre de otro día.
- Lo que necesita chofer: comisión con ventas y que el empleado vea su préstamo.
