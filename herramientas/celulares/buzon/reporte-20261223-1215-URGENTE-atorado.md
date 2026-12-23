# URGENTE: el dueño queda atrapado CADA mañana (Redmi, APK 1.0.87, Día 3)

Ya lo reporté el Día 2 con la 1.0.84. **Vuelve a pasar el Día 3 con la 1.0.87**, así que no es algo de un solo día.

**Pasos:** abrir la app el tercer día y escribir el PIN.

**Pasó:** sale "Fija el precio de hoy" encima del tutorial del día ("Cobranza", `S.tut.k = d:admin:3`). No responde nada:
- "Cambiar el precio", "Está bien, el de ayer" y "Después";
- el botón atrás de Android;
- cerrar la app y volver a abrirla: sale igual.

`fallas` = 0. Los toques quedan anotados como "sin click".

**Causa:** `l43.js:22` detiene todos los clics que no son de `#tutov` mientras hay tutorial, y `#pr24ov` (120) queda encima de `#tutov` (95). El dueño no alcanza ni una ventana ni la otra. Solo salí con `tutTerminar()` desde la PC.

**Sugerencia, sin probar:** no abrir el tutorial del día si `#pr24ov` está abierta (y al revés), y que `l43.js:22` deje pasar los clics dentro de cualquier `[role="dialog"]` que esté encima.

# Probado del lado del dueño con la 1.0.87
## Errores
1. **GRAVE · Gastos cuenta dos veces la gasolina del chofer.** Más > Gastos: Semana y Mes dicen $5,470. Lo real es $1,470 + $2,000 = $3,470, que es lo que dice Cuadre > Semana. Los $2,000 salen como "Combustible de reparto · Administrador" y otra vez en "Gastos del chofer en su ruta".
2. **SERIO · Cierre de caja no se ajusta.** Contó $2,100, la app esperaba $2,180. Queda anotado "faltaron $80", pero sigue diciendo "Debería haber en caja $2,180".
3. **SERIO · Sueldo del dueño contradictorio.** Personal > Sueldos: "Sin sueldo, a pagar $0". Pendientes y Gastos: "Falta pagar sueldo del dueño $9,533, tocaba 15 dic".
4. **SERIO · Descuentos sin límite.** Con sueldo de $700 y faltantes de $1,785 deja el pago en $0 y ofrece "¿Pagarle $0?". La ley laboral limita los descuentos: conviene que lo revise un contador.
5. **Mayoreo del chofer:** el permiso viene en "lo puede dar sin pedirte permiso" y está escondido en Sueldos > Agregar extra o adelanto.
6. **Préstamos:** no se puede anular uno equivocado, solo registrar un abono. El asistente dice "Paso 1 de 4" y luego "de 5".
7. **Personal:** 15 avisos de fotos, uno por uno, antes de llegar a la gente.
8. **Aguinaldo:** "$0 por día" aunque ya tiene sueldo, y "se paga antes del 20 de diciembre" estando a 24.
9. **Letra grande:** en Inicio el signo "−" queda en otro renglón que "$1,578.85" y parece ganancia. El botón "+" tapa "Cambiar".
10. **Menú:** "Cambiar de usuario", "Cerrar sesión" y "Cerrar sesión en este celular" sin explicar la diferencia.
11. **Textos:** "este APK no trae Firebase"; en Cuadre por semana dice "Ventas del día" y "DÍA CON PÉRDIDA"; con meta de $0 dice "vas a buen ritmo"; Gastos ofrece cerrar noviembre en un negocio que empezó en diciembre.

## Sí funcionó
Paso de caja al banco (rechaza más de lo que hay), adelanto, aviso al prestar de más, cálculo del sueldo por días, cerrar sesión y recuperar todo, negar una segunda cuenta de dueño, y actualizar a la 1.0.87 sin perder datos.

**Pendiente:** el negocio desde cero lo haré al final, con respaldo, porque la app solo admite un negocio por nube.
