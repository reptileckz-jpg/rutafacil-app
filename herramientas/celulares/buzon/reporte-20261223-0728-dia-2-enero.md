# Días simulados 1 y 2 de enero · negocio 2 · versión 1.0.90

Las capturas están en la PC. En ningún punto hubo `ultimaFalla` (fallas: 0). Ya vi el arreglo 56 en la rama; lo pruebo en cuanto salga su APK.

## (a) Huecos que el repartidor pudo aprovechar
1. **GRAVÍSIMO · Se queda con cajas cuando su salida se reinicia.** Celulares: los dos. Pasos y causa en el reporte "URGENTE causa confirmada". Esperaba que el cierre pidiera 13 cajas; pidió 8 y dijo "Todo cuadra ✓".
2. **SERIO · Lo que el vendedor de mostrador quedó a deber no sale al pagarle.** Dueño, Personal → Sueldos. Pasos: recibir un corte de venta local con $50 de menos y después pagarle su semana. Esperaba un aviso del faltante; se le paga completo ($1,000) sin mencionarlo.

## (b) Errores y cosas confusas para el dueño
3. **SERIO · Proveedor sin nombre.** Cargas → Armar viaje, con Roatán y Macho marcados y ningún proveedor de macho. Esperaba "agrega un proveedor de macho". En el paso 3 sale escogido un proveedor en blanco (" · "); en la lista de Proveedores aparece una fila sin nombre, "Ambos · Sin deuda", y "Datos que faltan" sube de 44 a 46.
4. **SERIO · Distancias que se contradicen.** Mismo viaje: el paso 3 dice "~0 km de la bodega · ~0 min", el paso 7 dice "ida y vuelta ~308 km · ~0 L · $0" y ya en camino dice "~150 km". La ubicación del proveedor se puso en la configuración inicial (a unos 35 km), pero no pasó a su ficha: quedó sin ubicación, teléfono ni tipo. El costo de gasolina sale en $0.
5. **SERIO · Deja salir con cajas vacías que no existen.** Paso 9: propone 320 vacías, con 77 en bodega, y avisa "No cabe: ocupa ~188%". Aun así "Siguiente" y "Salir al viaje" pasan sin confirmar. El viaje guarda 320, pero el inventario mueve solo 77 (el total de taras sí queda bien: 248).
6. **SERIO · Sueldos en $0 sin avisar.** Gastos → Lo que va a salir: "Sueldo del chofer (estimado) $0" y "🟢 Alcanza bien". Nunca se les puso sueldo y la configuración inicial no lo pidió. Esperaba "falta ponerle sueldo".
7. **SERIO · Dos cantidades para el mismo sueldo.** El mismo día y la misma persona: Gastos dice $1,500 y Personal → Sueldos dice $1,000. La correcta es $1,000 (4 días trabajados).
8. **SERIO · 12 avisos casi iguales.** Personal: "no tomó la foto Frente / Atrás / Lado izquierdo / Lado derecho", repetido por 3 días, sin fecha y uno por uno. Tapan los sueldos. Convendría un solo renglón por día.
9. **SERIO · Odómetro final llenado con un número equivocado.** Repartidor, Cierre paso 1: ya decía 88,855 sin que nadie escribiera, y luego avisa "70 km de más".
10. **CONFUSO · "Siguiente" no hace nada.** Viaje, paso 8 ("¿Cargas combustible?"): sin contestar No o Sí, el botón no avanza ni dice qué falta.
11. **CONFUSO · Cerrar el mes solo enseña gastos.** No dice ventas ni ganancia, y no avisa que hay cierres sin recibir de ese mes, aunque después "ya no se puede cambiar".
12. **LEVE · Historial contradictorio.** Al cerrar un viaje que regresó sin carga quedan dos líneas: "Canceló el viaje… (nunca salió)" y "Cerró el viaje… (regresó sin carga)".
13. **LEVE · "Hoy" que ya no es hoy.** Los textos del historial guardan "Hoy jueves" y al día siguiente siguen diciendo "Hoy".
14. **LEVE · "A pagar $0" no cambia** al escribir el sueldo; el botón de pagar sí cobra bien.

## Lo que salió bien
- Dinero exacto: el cierre del 1 ene ($2,600) sube la caja de $12,440 a $15,040. Sueldos de $1,000 y $1,200 (4 días de la semana): caja $12,840. Dan recibo.
- Cerrar diciembre: 2 pasos y confirmación; queda "✓ Cerrado".
- Cancelar un viaje ya empezado: 4 pasos claros, obliga a contar las vacías en blanco, regresan 77 de 77 y no deja deuda. **Así debería pedirlas también el cierre del chofer.**
- El viaje reconoce que la camioneta ya se revisó hoy y no repite la inspección.

## No concluyente
La camioneta que el chofer ya traía en ruta se pudo escoger para el viaje. Como su salida se había reiniciado, no lo cuento como error; lo repito con la APK nueva.
