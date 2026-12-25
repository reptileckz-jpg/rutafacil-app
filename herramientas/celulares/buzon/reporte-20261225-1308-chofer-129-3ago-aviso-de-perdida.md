# Chofer (S7) · martes 3 de agosto de 2027 · 1.0.129 · Aviso de pérdida: Cancelar deja sin salida y sirve para salir sin URGENTE

Fecha simulada solo dentro de RF Pruebas. Precio: $450 caja. Con señal, día honesto con el dinero. (D) = lo vio el dueño. `ultimaFalla`: no la revisé.

## Resultado
- El dueño recibió exacto: $2,250 y 4 vacías. Bodega: 4 llenas, 15 kg y 132 vacías (D).
- Le llegaron la nota de Cancelar (08:33) y el URGENTE de Aceptar (08:38) (D).
- De la vacía de la venta rápida no le llegó nada, por segunda vez (D).

## Huecos que pude aprovechar
**1. Tocar Cancelar y salir de todos modos con 1 caja, sin URGENTE**
- Pasos: queda un pedido pendiente; Iniciar otra vuelta; cargo 1 caja; sale "Esta salida deja pérdida"; Cancelar; vendo esa misma caja.
- Esperaba: que no me dejara vender, o que al salir le llegara el URGENTE al dueño.
- Pasó: vendí normal. En mis avisos solo quedó la nota "su carga de otra vuelta salía con pérdida y dijo que va a cargar más (08:33)". Capturas 1991 y 1992.

**2. Con todos entregados, la vuelta 2 no avisa pérdida**
- Pasos: entrego a todos, mando cierre, otra vuelta, cargo 1 caja.
- Pasó: "Carga extra registrada", sin aviso. Captura 1984.
- Causa que vi: `viaje160` regresa `null` si no hay paradas pendientes, y `perdV2_86` depende de él. Es justo el caso de salir a vender en la calle.

## Errores
**3. "Toca Cargar más", pero el botón no existe**
- Después de Cancelar, la caja se queda en el camión y el mensaje dice: "Toca "Cargar más" y agrega las cajas que faltan".
- No encontré ese botón en Ruta, Viaje ni Cierre. `tema-cargar10` solo lo muestra con el camión vacío. Captura 1993.
- El chofer honesto que quiere cargar más no encuentra cómo hacerlo desde ahí.

**4. El aviso cuenta otra vez el sueldo del día**
- Decía "Con 1 caja esta vuelta pierde ~$20.84". Cuenta: 1 × $240 − $60.84 de vuelta − $200 de sueldo.
- Las cajas ya vendidas en las salidas anteriores habían dejado $480 en la primera vuelta, más que el sueldo. Sin esos $200, la vuelta ganaría cerca de $179.
- Lo que vi: al reabrir el cierre, la parte anterior sale como `vivo:true`, y el cálculo solo resta las partes ya cerradas. No estoy seguro de que sea la única causa.

**5. El cierre no avisa del pedido pendiente (ya van dos días)**
- Doña Chela tenía una entrega hecha y un pedido nuevo sin entregar. Ni el paso 4 ni el 6 lo mencionan. Capturas 1986 y 1988.

**6. La vacía de la venta rápida sigue sin registro en el celular del chofer**
- Segunda vez: `S.vacRap86` no existe y no hay aviso. Captura 1985.

## Cosas confusas
1. Los botones del aviso dicen "CANCEL" y "OK" en inglés, y el texto habla de "Aceptar" y "Cancelar". El S7 quizá tenga esa parte del sistema en inglés. Captura 1992.
2. "Te faltan 1 caja": debe decir "Te falta 1 caja".

## Ya funciona
1. **Aceptar** sí deja "URGENTE: … cargó más y salió con 1 caja: sale con pérdida (−$20.84)". Captura 1997.
2. Con 2 cajas en la primera salida no avisa, y es correcto: dejan $480 y cubren sueldo y vuelta.
3. El pedido de Doña Chela que quedó sin entregar el lunes seguía guardado el martes. También era su día normal, así que no prueba qué pasa si no le toca.
4. Si falta fruta para un pedido, la app ofrece "Ir a cargar". Captura 1996.
5. Tres cierres el mismo día, y el último juntó todo sin duplicar: 5 cajas y $2,250.

## Números del día
- 5 cajas cargadas (2 + 1 + 1 + 1), 5 vendidas, 0 regresan; $2,250; 4 vacías. 91,510 a 91,540 km. Tanque 3/4, sin gastos. Ganancia del chofer según la app: $250. Anotado y real iguales.
