# Reporte del DUEÑO · parte 49 · Encargado con todos los permisos (1.0.119 y 1.0.120)

Miércoles 16 de junio de 2027 simulado. El dueño se fue de vacaciones y dejó al chofer de encargado con los 5 permisos, pagos de hasta $500 y $300 de efectivo. El encargado hizo sus trampas con la 1.0.119; el regreso ya fue con la 1.0.120. Las causas 1 a 4 las revisé en el código de la 1.0.120 y siguen igual; ahí no las repetí en el celular.

## Fallas de dinero y de control

1. **URGENTE: avisos falsos a nombre del encargado.** Al dueño le llegaron 49 avisos; unos 45 son falsos. Dicen que el encargado registró gastos desde enero, sueldos que pagó el dueño, mensualidades y "Saldo de gastos anteriores".
   - Pasos: nombrar encargado, él abre su app y trabaja; revisar los avisos en el celular del dueño.
   - Pasó: los 45 gastos y las 8 mermas del negocio quedaron marcados `enc86: 1`. Los reales (caseta de $100 y merma de $373.86) se pierden entre los falsos.
   - Causa probable: `tema-buzon86.js:684`, `encPush86` cambia el `push` de `S.gastos` y `S.mermas`. Cuando la app junta lo que llega de la nube, también usa `push`, y todo queda marcado como si lo hubiera metido el encargado.
   - Sugerencia: marcar solo cuando el registro es nuevo y su autor es el encargado (`g.q`), o en el botón que guarda. También hay que quitar las marcas que ya quedaron.
2. **Los pagos a proveedor del encargado no avisan.** Pagó $200 y $400 en efectivo; la caja bajó $600 y no llegó ningún URGENTE. Solo salen en "Lo que pasó hoy".
   - Causa: `tema-buzon86.js:692` revisa `S.pagosProv`, que está vacío. Los pagos se guardan dentro de la carga (`c.pagos`, con `q` "… (encargado)").
3. **El límite de pago se brinca partiéndolo.** $600 lo frena y pide permiso. $200 y luego $400 al mismo proveedor, en el mismo minuto, sí pasan. La solicitud de $600 se queda abierta: si el dueño la autoriza, se pagan otros $600.
   - Sugerencia: sumar lo pagado en el día, por proveedor y en total.
4. **El encargado sí puede anotar merma directa.** "Fruta que ya no sirve" → "Registrar como merma" quitó 1 caja ($373.86) sin foto.
   - Causa: el bloqueo es para el botón `tfok`; este botón es `tirar` (`base-v38.html:3559`) y al encargado lo trata como administrador.
5. **Anular un gasto de caja del encargado (1.0.120)** no pregunta quién tiene el dinero. Anulé la caseta falsa de $100: la caja subió de $240 a $340, pero ese efectivo lo trae el encargado. Con los gastos de ruta sí pregunta (captura 1699).
6. **Regreso de vacaciones sin cuentas (1.0.120).** Dice "0 rutas cerradas · 161 cosas hechas por el encargado · 7 movimientos en la actividad". No enseña los $700 que gastó, la merma, ni el cambio de precio, y no pregunta por los $300 que se le dejaron. El precio se queda en $400 aunque el plan guardó $450 (captura 1696).
   - Sugerencia: una hoja con lo que gastó, pagó y tiró, el precio de antes y el de ahora, y "¿cuánto te regresó de los $300?".
7. **Precio de $450 a $400:** queda abajo del mayoreo mínimo ($420). Al encargado no le pregunta nada y al dueño le llega como aviso normal.

## Cosas confusas para el dueño

8. **"Estás de vacaciones: tus avisos urgentes le llegan a…"** el mismo encargado del que tratan los avisos.
9. **Ficha del proveedor:** la pestaña "Historial" solo trae el precio por kilo. Los pagos no están ahí (captura 1701).
10. **Cargas:** "Tienes 195 cajas y vendes ~1 al día: te alcanzan hasta el sáb 6 nov". No toma en cuenta que la fruta se pasa antes.

## Lo que sí funcionó

- El encargado **no pudo**: quitarse sus faltantes, pagarse, adelantos, extras, préstamos, aguinaldo, quitarse faltas, subirse el sueldo, retirar dinero, ver Cuadre ni Estadísticas, ni anular su propia caseta.
- **Números iguales en los dos celulares:** caja $940 − $100 − $200 − $400 = $240; bodega 6 cajas, 95 kg y 31 vacías.
- **"No" a la solicitud de $600:** queda negada y en el historial.
- **Al regresar** se le quitaron los permisos al encargado.
- **Actualizar a la 1.0.120** no movió caja, banco ni bodega.
