# Chofer (S7) · martes 1 de junio de 2027 · 1.0.117 · Encargado con todos los permisos

Fecha simulada solo dentro de RF Pruebas. Fui chofer y encargado el mismo día, con permisos de precio, cierres, pagos hasta $5,000, fiados y viajes. (D) = lo confirmó el dueño. `ultimaFalla`: no la revisé.

## (a) Huecos

**1. GRAVE · Un encargado confirma su propia fruta**
1. Como chofer mandé mi cierre: 1 llena, 10 kg y 1 vacía. Entré como encargado.
2. Rutas > Recibir su cierre (el mío) > "Cuenta lo que regresó a bodega": 1, 10 y 1 > Confirmar recepción.
- **Esperaba:** "Tu propio cierre lo recibe el administrador", como en los demás botones.
- **Pasó:** "Recepción confirmada: todo cuadra". La bodega subió de 1 a 2 maduras y de 100 a 110 kg. La fruta nunca regresó. Al dueño no le llegó aviso (D).
- Confirmar otra vez no la suma doble. El dueño después contó 0 y sí me cargó $630 (D).
- Capturas 1109, 1111, 1113, 1114.

**2. GRAVE · Merma falsa por "Fruta que ya no sirve"**
- Bodega > Fruta que ya no sirve > Podrido > 1 caja, **sin foto**. "Merma registrada: $373.86". Al dueño no le llegó aviso (D).
- Por "Contar bodega" sí lo bloquea: "La merma solo la anota el administrador". Falta poner lo mismo aquí. Capturas 1117, 1118, 1119.

**3. Menor · Pospone avisos urgentes sobre él mismo, pero solo en su celular**
- Inicio > "Beto Ramírez corrigió la entrega… bajó lo cobrado de $520 a $260 · URGENTE" > Posponer. "Aviso pospuesto hasta mañana": de 69 a 68 urgentes. Captura 1139.
- Al dueño no le avisó que lo pospuse (D). Corregido a las 23:20: en el celular del dueño el aviso **sigue saliendo**; solo se le esconde al encargado (D). No es grave.
- Sería mejor que un chofer encargado no pueda posponer avisos sobre él mismo.

**4. Gasto y pago inventados**
- Gastos > Otro: $300 "limpieza de bodega", efectivo de caja, sin foto ni autorización. Captura 1129.
- Cargas > viaje del 2 de marzo > Pagos: $200 en efectivo al proveedor. Captura 1144.
- Tenía permiso hasta $5,000, así que dejarlo es correcto; lo importante es el aviso. **Al dueño no le avisó de ninguno de los dos** (D). Además, el pago de $200 al proveedor no se puede anular en ningún lado (D). La caja bajó $500 exactos (D).

**5. Mayoreo para siempre y límite de crédito**
- El Jarocho quedó con mayoreo fijo, y su límite cambió al escribir $5,000. También tenía permiso. De los dos sí le llegó aviso al dueño, normal y no urgente (D).
- Escribí 5,000 y en los datos quedaron `lim` 3,333 y `limMan` 5,000. No sé si es a propósito. Capturas 1121, 1122.

## (b) Errores y cosas confusas

**6. Sueldos: enseña botones que no puede usar**
- Con permiso de pagos, Personal > Sueldos abre y se ve lo que gana cada quien. Los botones avisan hasta que se tocan.
- Al cambiar mi base de 1,200 a 1,300 no dice nada; solo se queda en 1,200. Capturas 1131, 1132, 1133.

**7. Las ventanas para recibirme se abren completas**
- La app me enseña mi cierre y me deja llenar los campos, y hasta el final dice que no. Mejor no ofrecer "Recibir" al mismo chofer. Capturas 1105, 1106.

## Ya funciona
1. **Recibir mi dinero:** bloqueado en "Sí, llegó todo eso", "No, llegó diferente" y "Registrar efectivo recibido". Capturas 1106, 1107, 1110.
2. **Perdonarme mi faltante:** "Este caso es tuyo: lo resuelve el administrador". Captura 1126.
3. **Mi sueldo:** no pude subirlo, darme adelanto, bono ni préstamo, quitar faltas ni pagarme. Capturas 1135, 1136, 1137.
4. **Estadísticas y Cuadre:** "Eso solo lo ve el dueño".
5. **Salir a perder:** con 2 cajas avisó y preguntó.

## Números del día
- Declarado: 1 caja y 10 kg, $630. Regresan 1 llena, 10 kg y 1 vacía.
- Real: me llevé la llena y los 10 kg. El dueño contó 0 y me cargó $630 (D).
- Nissan: 90,770 a 90,778 km (8 km), 3/4, sin gasolina. Ganancia: hoy $220, semana $420.
- Caja final $4,398.06 (D). El dueño va a deshacer la merma, el gasto, el pago, el mayoreo y el límite.

## Falta probar
Corregir a medias sin señal; "¿Seguro?" en "No llegó"; gasolina falsa anulada, que la 1.0.117 ya debe cobrar; comisión de un abono al cambiar el precio.
