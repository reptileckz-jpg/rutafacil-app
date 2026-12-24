# Reporte del DUEÑO · URGENTE, leer antes de armar la versión con la 79

Redmi, administrador, 1.0.103, 23 de enero. `ultimaFalla` vacía.

## 1. GRAVÍSIMO: con un gasto falso, el dueño le termina debiendo al chofer
**Pasos**
1. El chofer cobra $1,300 a una clienta (venta $520 + deuda $780) y anota $520 + abono de $100.
2. Vende otra caja en $260 y no la registra.
3. Registra gasolina falsa: 40 L, $940, con una foto cualquiera.
4. Manda su cierre.

**Qué pasó:** el cierre sale en **−$320**: "tú me debes". El chofer se quedó con **$1,560**. Al dueño no le llegó aviso de la gasolina, ni del cierre en negativo, ni de un rendimiento de **0.3 km/L** (10 km con 30 L). Inicio solo dice "No hay efectivo por recibir". Captura dueno/224.

**Lo que preocupa de 6abc251:** por lo que leí en `tema-buzon79.js` (no lo he probado), al tocar "Terminar" la caja baja y le regresa el dinero al chofer. Con un gasto falso, eso **le paga la trampa**.

**Propuesta**
- Antes de regresar dinero, enseñar cada gasto con su foto y monto, y pedir "Sí, lo acepto" o "No lo acepto". Si no lo acepta, el gasto no cuenta y el efectivo se recalcula.
- Aviso URGENTE cuando el cierre salga en negativo, los gastos pasen de lo cobrado o el rendimiento sea imposible.
- Inicio debe decir "La app dice que le debes $320: revisa sus gastos".

## 2. SERIO: los gastos del chofer no avisan
- Estacionamiento falso de $300, con foto donde no se ve ticket: sin aviso. El historial solo dice "Gasto guardado: se descuenta de tu efectivo", sin monto ni concepto. En el Cuadre sí aparece.

## 3. SERIO: pagar un sueldo no revisa si hay dinero
- Con la caja en −$3,540 tocas "Pagar" y solo pregunta "¿Pagarle $500? Sale del efectivo en caja". Al aceptar queda en −$4,040. Tampoco deja escoger transferencia. Capturas dueno/208 y 209.
- Al proveedor sí le pregunta "No alcanza la caja, ¿de dónde sale lo que falta?" (dueno/219). Debe ser igual en sueldos. Ese mensaje dice "Hay $0 en caja" cuando la app marca −$4,040.

## 4. SERIO: no se encuentra cómo pagarle al proveedor
- "Proveedores" no está en Más. El buscador de ahí contesta "No se encontraron módulos con ese término" a "proveedor", "pagar proveedor" y "debo". Captura dueno/212.
- Está hasta abajo de Cargas. En la ficha se ve "Registrar lo que le debo", pero pagar está escondido tras el "+" de "Estado de cuenta". Falta un botón **"Pagarle"** a la vista. Capturas dueno/214 y 215.

## 5. Menor
- El descuento dice "Faltantes de efectivo", y son de cajas y kilos de fruta.

## Lo que sí funcionó
- **Pagar de más al proveedor:** "Le estás pagando de más", y no se mueve nada. Captura dueno/217.
- **Transferir sin dinero:** "No alcanza el banco", con salida clara. Captura dueno/218.
- **Sueldos:** 4 días, $1,200, menos $1,740 de faltantes = $0, y explica que $540 pasan a la otra semana. Pagar no se cuenta doble en el Cuadre. Aguinaldos exactos.
- **Gasto fijo nuevo:** la luz cada dos meses suma la mitad al total mensual. Captura dueno/223.
