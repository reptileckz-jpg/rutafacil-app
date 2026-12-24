# Reporte del DUEÑO · parte 9 · bloque 84 repetido en la 1.0.111

Celular del dueño, martes 2 de marzo de 2027 simulado. 0 fallas en el estado de la app.

## Aviso importante sobre mis pruebas (no es falla de la app)
Yo adelantaba la fecha de **todo el celular**. Los certificados de Google vencen el 22 de febrero de 2027, así que desde ese día simulado la app no pudo hablar con la nube (error -201 de certificado) y juntó más de 119 cambios sin subir.
- Ya lo corregí: el celular queda con su fecha real y la simulada va solo dentro de la app. Al reconectar subió todo y los números quedaron iguales.
- **Lo probado del 22 de febrero al 1 de marzo simulado (partes 6 a 8) fue solo local.** Las fallas de pantalla y de cuentas siguen valiendo, pero **"borrar datos de prueba" y "restaurar respaldo" quedan por repetir con nube**.

## Errores nuevos, del más grave al menos grave

1. **El encargado puede anular gastos del dueño, sin aviso.**
   - Pantalla: Más → Gastos, como encargado con un solo permiso: "Recibir cierres".
   - Pasos: tocar un gasto que registró el dueño (Compra de bien $700) → Borrar → "No se hizo" → Anular.
   - Esperado: que no pueda, o que le llegue un aviso urgente al dueño.
   - Pasó: lo anuló. La caja subió de $3,692.04 a $4,392.04. No salió en urgentes ni en los movimientos del día; solo queda en el historial. Captura 1108.

2. **"Deshacer" al comprar un bien no regresa el dinero.**
   - Pantalla: Bienes → Agregar bien.
   - Pasos: bien de $400 comprado hoy → pagado del banco → Guardar → Deshacer.
   - Esperado: que se quite el bien y regresen los $400.
   - Pasó: se quita el bien, pero el banco sigue $400 abajo y se queda el gasto "Compra de bien". En las multas sí regresa todo. Captura 1095.
   - Causa probable: `tema-buzon84.js`, parte 6, anota el gasto y el banco por fuera de lo que cubre "Deshacer".

3. **Un gasto pagado con "Tarjeta" no sale de ningún lado.**
   - Pantalla: Más → Gastos → Estacionamiento → $100 → Tarjeta.
   - Pasó: cuenta como gasto, pero no baja la caja ni el banco (con Transferencia sí baja). Si es tarjeta de débito, el banco queda inflado; si es de crédito, falta decir que se debe. Captura 1066.

4. **El letrero "119 cambios sin subir" tapa el botón "Sí, ya registré todo"** al terminar un viaje, y no deja avanzar. Es el mismo caso que ya se vio en el cierre del chofer. Además, no dice por qué no sube: el estado de la nube decía "listo". Sería bueno que, si la fecha del celular está mal, lo diga. Captura 1074.

## Confuso para un señor de 50 años
5. Multa, seguro y bien preguntan con dos ventanas del sistema: "Aceptar = sí, de la caja. Cancelar = te pregunto si fue del banco". Mejor una sola con dos botones: **Caja** y **Banco**. Captura 1086.
6. El servicio de taller sale directo de la caja sin preguntar, y no trae "Deshacer". Captura 1096.
7. "Plan … (undefined)" en gastos fijos: `base-v38.html:2126` usa el número de teléfono (`b.num`) sin revisar que exista.
8. Al encargado le siguen saliendo "Armar viaje" y "Retiro del dueño", aunque no puede usarlos. También ve cuánto se le debe a cada proveedor y "Registrar lo que le debo". Capturas 1102, 1103 y 1105.
9. En la ficha del empleado, al terminar el encargo dice "Encargado del sáb 6 feb al vie 5 feb" y conserva "Quitar encargo". Pasa porque al regresar se guarda como fin el día anterior. Captura 1098.
10. El aviso de cada gasto del encargado va a los movimientos del día, no a los urgentes. Si el dueño está de vacaciones con "solo lo urgente", quizá no lo vea.
11. El viaje pide el nivel de DEF a la Tornado, que usa gasolina. Captura 1069.
12. En una multa todavía sale para escoger el empleado dado de baja. Captura 1085.
13. La moto comprada desde el simulador queda con tanque de 80 L y límite de 105 km/h, y el enganche de $12,000 no pregunta de dónde salió. Captura 1089.

## Lo que ya quedó bien del bloque 84
| Arreglo | Prueba | Resultado |
|---|---|---|
| Borrar un gasto (0912 #4) | Estacionamiento $100 | Pide motivo, queda tachado y regresa el dinero |
| Abono a capital de más (0912 #2) | $40,000 con deuda de $36,000 | No lo deja |
| Anular un abono (0912 #1) | $1,000 | Regresan la caja y la deuda |
| Transferencia baja el banco (0912 #3) | $100 | $5,738.46 → $5,638.46 |
| Servicio de taller (0859 #1) | $450 | Sale de la caja y cuenta en el Cuadre |
| Bien comprado hoy (0859 #2) | $700 | Pregunta, y va "fuera de la operación" |
| Nombres repetidos (0859 #3) | Mayúsculas, sin acentos y con espacios | No deja, ni cliente ni proveedor |
| Fijos y multa del banco (0859 #8 y #9) | $249 y $300 | Bajan el banco |
| Pago a cada proveedor en un viaje combinado (1223 #1) | $1,000 y $300 | Deudas exactas: $11,024.12 y $2,575.88 |
| Transferencia dentro del viaje (1223 #4) | $300 | Baja el banco al momento |
| Odómetro del viaje (1223 #2) | Tornado | Propone el suyo y avisa del salto a 211,268 |
| Más llenas que vacías (1223 #3) | 30 con 5 vacías | Pide revisar |
| Encargado: precio, retiro y viajes (1245 #1 a #3) | Solo "Recibir cierres" | Rechaza los tres; tampoco paga a proveedores |
| Cerrar mes (1245 #6) | Febrero | La tarjeta dice 31 gastos; la ventana no la repetí porque febrero ya está cerrado |

**Falta probar:** el nombre del negocio en el recibo de pago (0912 #10). Lo reviso en la nómina del sábado.
