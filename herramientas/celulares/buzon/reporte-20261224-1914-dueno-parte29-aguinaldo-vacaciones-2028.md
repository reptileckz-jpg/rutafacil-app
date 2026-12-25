# Reporte del DUEÑO · parte 29 · aguinaldo, vacaciones y cambio a 2028 (1.0.113)

Celular del dueño, del 22 de noviembre de 2027 al 22 de enero de 2028 simulados.

## Errores, del más grave al menos grave

1. **El aguinaldo que no se pagó en diciembre se pierde el 1 de enero.**
   - Pasos: dejar sin pagar el aguinaldo 2027 de dos empleados ($3,857.14 y $2,614.29) → abrir el 22 de enero de 2028 → Más → Personal → Sueldos.
   - Esperado: "Debes el aguinaldo 2027", con botón para pagarlo. Pasó: solo sale "Aguinaldo 2028 · Todavía no toca pagarlo". No hay aviso ni forma de pagar el de 2027. Capturas 1392 y 1394-vac-4.
   - Causa: `tema-agui36.js` usa solo `TODAY.getFullYear()` para mostrar y pagar. `ag36Obj(c, 2027).falta` todavía da la cantidad correcta.
   - Sugerencia: mostrar primero el año anterior mientras falte algo. No probé si el finiquito lo incluye.
2. **El recordatorio del aguinaldo se quita justo cuando ya vas tarde.**
   - Solo sale del 10 al 20 de noviembre y del 10 al 20 de diciembre. El 22 de noviembre faltaba la mitad de tres empleados y no había ningún aviso.
   - Esperado: que siga, en rojo, hasta pagarlo. La pantalla promete "La app te avisa".
3. **Estadísticas y Cuadre no dicen lo mismo en 2028.**
   - Estadísticas → Año abre en 2027. Al escoger 2028 dice "No hay datos en esa fecha"; el Cuadre ya lleva −$19,000 por sueldos. Capturas 1397 y 1398.
   - En 2027: Estadísticas −$448,247 y Cuadre −$342,154.42 (diferencia ya reportada antes).
4. **Dos ventanas encimadas.** Con la app abierta de un día a otro, el recibo de pago seguía abierto y "Fija el precio de hoy" salió encima. Captura 1390.

## Lo que confunde

- El 22 de enero: "Tienes 83 avisos urgentes". Junta mensualidades, deudas y tanques de hace un año, y ninguno habla del aguinaldo que se debe.

## Lo que salió bien

- Aguinaldo: $214.29 × 15 × 344/365 = $3,029.35. Pagado en dos partes, $1,514.68 y $1,514.67; la caja bajó exacto las dos veces y quedó "completo".
- El aviso de diciembre sí sale, con las tres cantidades correctas.
- Vacaciones: 12 días al cumplir un año, 14 a los dos, con prima del 25%.
- Sueldo atrasado de 36 semanas: 216 días × $300 = $64,800.
- Al cambiar de año no se movieron la caja, el banco ni la bodega.
- La lista de años ya incluye 2028.
