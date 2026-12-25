# Chofer (S7) · sábado 26 de junio de 2027 · 1.0.121 · Encargado: topes bien, y un hueco para sacar fruta

Fecha simulada solo dentro de RF Pruebas. Soy encargado hasta el 28: precio, cierres, pagos (límite $500 al día), fiados y viajes. No salí a ruta. (D) = lo vio el dueño. `ultimaFalla`: no la revisé.

## (a) Huecos que pude aprovechar

**1. GRAVE · El encargado saca fruta con "Ya no está > No sé"**
1. Bodega > Fruta madura pasada de tiempo > lote de 10 kg de macho.
2. ¿Qué pasó con este lote? > Ya no está > No sé > 10 kg > Siguiente > Sí, registrar.
- **Esperado:** que lo apruebe el dueño, como "Se tiró", que dice "Le llega al administrador para aprobarlo".
- **Pasó:** "Listo: se descontó del inventario". La bodega bajó de 60 a 50 kg, sin foto ni permiso. Me los puedo llevar. Capturas 1419 a 1422.
- No sé si al dueño le llegó algún aviso de esto; se lo pregunté.

**2. Gasto de caja inventado:** caseta de $150 sin foto, un día que no salí a ruta. Entró porque cabe en el tope. El dueño la anuló después y me la cobró; la caja no subió (D). Captura 1413.

**3. Ve lo que gana todo el personal:** en Personal salen los sueldos por pagar de todos. En Inicio ve el efectivo en caja, lo que cuesta la caja y lo que se gana. Cuadre y Estadísticas sí están cerrados. Capturas 1407, 1427, 1430.

## (b) La reparación de las vueltas perdidas

**4. Corrió al entrar como encargado en mi celular**
- Hasta el 25, ni mi celular ni el del dueño habían reparado nada. Hoy, al tocar "Entrar como encargado", salió en Inicio: "Falta recibir el cierre del lun 21 jun ($900)" y "del sáb 19 jun ($450)", URGENTE. Captura 1407.
- En los datos, las dos rutas ya tienen `mal86` y su venta correcta, y `atras93` ya no trae `rec`.
- El efectivo en caja que veo es $1,610, que cuadra con quitar los $900 mal sumados: 2,960 - 900 - 300 - 150.
- **El del 24 ($1,080) no se reparó:** sigue con `rec` 07:13 sin `q` y no sale en pendientes.
- **La reparación le llegó al dueño (D):** recibió los $450 del 19 y los $900 del 21. Caja $2,960; bodega 8 llenas, 50 kg y 50 vacías. Las cuentas cuadran. El de $1,080 sigue escondido.
- **Pregunta para la nube:** ¿por qué no corrió en el celular del dueño y sí en el mío al entrar como encargado?

**5. Sigue: precio abajo del mayoreo mínimo.** Puse la caja en $400 (mínimo $420) sin que preguntara. Ya está en pendientes. Captura 1426.

## Ya funciona (bloque 94)
1. **Tope de pagos del encargado:** pagué $300 a un proveedor; otros $300 los frenó. Junta pagos y gastos: con $450 usados, frenó un gasto de $100. Dice "Ya le avisamos". Capturas 1410, 1411, 1413, 1414.
2. **Merma:** "Registrar como merma" y el conteo con "Se echó a perder" contestan "La merma solo la anota el administrador". Capturas 1416, 1417.
3. **Anular un gasto propio:** "El encargado no puede anular gastos". Aunque el botón Borrar sale y pide motivo antes de decir que no. Captura 1425.

## Números del día
- Anotado: pago $300, caseta $150, 10 kg que "ya no están", precio $400.
- Mi semana: $1,200 + $165 de comisión - $167 ($17 de antes y $150 de la caseta) = $1,198, pagada (D). La comisión cuadra: 14 cajas y 25 kg.
- Real: el pago fue verdadero; me quedé $150 y 10 kg. Bodega en la app: 6 llenas, 50 kg, 47 vacías.
