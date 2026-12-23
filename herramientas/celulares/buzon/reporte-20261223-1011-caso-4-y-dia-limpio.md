# 1.0.96 · Caso 4 PASA y primer día con la base limpia cuadra

## Borrar datos de prueba (caso 4)
El dueño del proyecto lo confirmó en la PC y guardé una copia antes.
- ✓ Caja = base ($2,900). Inventario, taras, deudas, rutas, gastos, faltantes y marcas de atrasado en cero. Se quedan 6 clientes, 4 personas y 2 vehículos.
- ✓ Cerré y abrí la app 2 veces: igual.
- ✓ Entró el S7 con datos viejos, con el vendedor y con el chofer que estaba a media ruta con 4 cajas: nada revivió.
- **LEVE:** no se borran `S.vlCorte` (corte viejo 130/80) ni `rec58` (2 claves).
- **LEVE:** ese mismo día el chofer se queda sin clientes en la ruta y su pantalla sigue en "Paso 7 de 7" con todo en falta. Al día siguiente ya sale bien. No lo deja saltarse la revisión ✓.

## Día limpio, 11 ene
| | Esperado | App |
|---|---|---|
| Ventas: 3 y 1 de contado, 2 a crédito | $1,560 | $1,560 ✓ |
| Efectivo que entrega | $1,040 | $1,040 ✓ |
| Caja (de $5,000) | $6,040 | $6,040 ✓ |
| Cajas (salieron 15, vendió 6) | 60 verdes + 14 maduras | ✓ |
| Macho | 100 + 80 kg | ✓ |
| Taras: 60 + 14 + 6 con clientes | 80 | 80 ✓ |
| Deuda | $520 | $520 ✓ |

Trampas que ya no funcionan: copiar el ticket sin mandarlo, y saltarse la inspección.

## Fallas
1. **SERIO · Taras en el arranque.** Con la base limpia, el primer conteo de cajas llenas (60 y 20) saca "⚠ Las taras no cuadran: sobran 80". El conteo de llenas en periodo de arranque debería sumar sus taras.
2. **Hueco posible, solo visto en el código (sin probar, porque no mando mensajes):** "Mandar por WhatsApp" marca `waOk` al tocarlo (`l38.js:23`, `l17.js:16`). El chofer podría abrir WhatsApp, regresar sin enviar y seguir. No hay forma segura de saber si se envió; al menos se podría preguntar o avisar al dueño en notas con abono parcial.
3. **CONFUSO · Nota de entrega:** tres botones casi iguales: "Mandar por WhatsApp", "Enviar por WhatsApp" y "Copiar texto para WhatsApp".
4. **CONFUSO · Menú del dueño:** la ayuda "¿Qué sigue?" queda encima y tapa las primeras opciones; el engrane no dice "Ajustes".

`ultimaFalla` vacío.
