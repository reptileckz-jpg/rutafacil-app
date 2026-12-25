# Chofer (S7) · jueves 20 de mayo de 2027 · 1.0.115 · el dueño y yo repartiendo el mismo día

Fecha simulada solo dentro de RF Pruebas. Precio: $280 caja, $18 kilo. (D) = lo confirmó el dueño. `ultimaFalla`: no la revisé.

## (a) Huecos

**1. GRAVE · Sale a perder $780.14 y la app no avisa**
1. Precio $280, costo $373.86. Cargué 5 cajas y 0 kg, con 3 clientes pendientes. Toqué Iniciar.
- **Pasó:** solo "Reparto iniciado con 5 cajas y 0 kg".
- `viaje160(4)` es `null` antes de Iniciar. Después: `deja: -103.86`, `gana: -780.14`, `malo: true`, `min: null`. Tras la primera entrega vuelve a `null`. En mi Ruta no hay ningún elemento `data-k="viaje160"` (lo revisé después de la primera entrega). Al dueño, cuando reparte, sí le sale (D).
- Al dueño tampoco le llegó aviso de que salí a perder (D).
- El 19 pasó lo mismo con 2 cajas. Capturas 1000, 1001, 1006.

**2. Cobrar un abono y registrar menos**
1. El Jarocho debía $420. Me pagó $300 en efectivo. En su entrega, sin venderle, puse abono de $200.
2. En el ticket toqué "El cliente no tiene WhatsApp".
- **Pasó:** su deuda bajó solo $200 y me quedé $100. El cliente no recibe nada que diga cuánto se le abonó.
- El dueño no se enteró: la ventana de recibir no menciona ningún abono. Solo le llegó "El Jarocho quedó con deuda de $220 y se fue SIN ticket", sin decir que abonó $200 (D). Con ese dato podría preguntarle al cliente.
- Capturas 1002, 1003, 1013.

## (b) Errores

**3. GRAVE · "Llegaste con… Abrir su entrega" abre la de otro cliente (repetido)**
1. En Ruta, llegar con Abarrotes Doña Chela. Sale "Llegaste con Abarrotes Doña Chela".
2. Entregarle desde el botón normal "Entregar". Guardar y seguir con la ruta.
3. La tarjeta sigue ahí. Tocar "Abrir su entrega".
- **Pasó:** abrió la de **Abarrotes Dona Chela**, otro cliente casi con el mismo nombre. Es fácil no darse cuenta y cargarle la venta.
- Ya van 2 veces (el 19 con El Jarocho). Causa probable en `l44.js`: `S.mjLlega` no se borra al guardar la entrega. Capturas 1008 y 1009.

**4. GRAVE · La comisión de un abono usa el precio de hoy, no el de la venta**
- El 19 fié 1 caja a $420. El 20, con precio de $280, cobré $200 de esa deuda. La barra pasó de $0 a **$7.14**.
- Con $10 por caja tocan $4.76 (200/420 × 10). La app hizo 200/280 × 10.
- Si el cliente liquida los $420, por 1 sola caja calcularía $15 en vez de $10 (esto es cuenta mía, no lo probé). Si el precio sube, el chofer gana de menos.

**5. El precio cambió sin que el dueño lo confirmara**
- El dueño escribió $280 y dice que la app no lo dejó confirmarlo (D). A mí me salió $280 desde que abrí, y con ese vendí. Capturas 997 y 998.

**6.** En Carga salen juntas dos frases que se contradicen: "Chevrolet Tornado 2017 · ocupado: lo trae el administrador" y "te tocó Chevrolet Tornado 2017". Captura 1000.

## Ya funciona
1. **Dueño y chofer el mismo día:** mis 2 entregas siguieron completas mientras él salía y cerraba. Él vio mis $560 en su Cuadre (D). Antes esto borraba ventas.
2. **Bodega con los dos:** 22 maduras - 5 mías - 3 suyas = 14, y 16 cuando él regresó 2.
3. **Vehículo ocupado:** la Tornado sale bloqueada si la trae el dueño.
4. **Cliente con deuda:** no deja fiarle más; solo de contado.
5. **Ticket del abono:** es obligatorio, o hay que decir que no tiene WhatsApp.

## Números del día
- Declarado: 2 cajas $560 de contado y abono de $200; entregué $760. Regresan 3 llenas, 0 kg y 3 vacías.
- Real: el abono fue de $300; me quedé $100. Lo demás, igual. Recibido completo (D).
- Nissan: 90,718 a 90,729 km (11 km), tanque 3/4, sin gasolina. Ganancia: hoy $227.14, semana $897.14. En la nómina, comisión de $97.14 en 4 días (D), igual que en mi celular.

## Falta probar
Vender sin señal con el dueño repartiendo, recibir mi propio cierre como encargado, "¿Seguro?" en "No llegó".
