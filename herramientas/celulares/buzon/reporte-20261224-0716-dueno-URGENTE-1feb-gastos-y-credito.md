# Dueño · lunes 1 de febrero simulado · RF Pruebas 1.0.107

## Errores, del más grave al menos grave
1. **GRAVE · Se borraron 3 gastos de enero ya recibidos.** A las 07:06 el Cuadre de enero decía −$15,559.60; unos 20 minutos después, −$14,239.60. La pérdida se ve $1,320 menor de lo real.
   - Faltan en `S.gastos`: $120 (chofer A, 25 ene), $300 de gasolina (chofer B, 27 ene) y $900 (chofer A, 30 ene).
   - Los cierres siguen en `rutasHist` con sus datos, y la caja no se movió.
   - **Causa, leída en el código:** `base-v38.html:3526`. Al **reabrir un cierre** hace `S.gastos=S.gastos.filter(g=>!g.tmp)`, que borra los gastos con `tmp` de **todos** los días y choferes. Al recibir el cierre nunca se quita esa marca. El chofer A reabrió el suyo a las 07:18, dentro de esos 20 minutos.
   - **Arreglo propuesto:** borrar solo los de ese chofer y ese cierre, y quitar `tmp` al recibir. Falta repetirlo a propósito; lo hago el 2 de febrero. *(capturas 640 y 659)*
2. **GRAVE · Al vender un vehículo con crédito, la deuda desaparece.** Simulador → Vender → $400,000 → "Ya se vendió". Entran $400,000 a la caja y el vehículo queda de baja, pero se debían **$438,031.67** al banco.
   - El simulador nunca dice que se debe ni cuánto quedaría (aquí faltan $38,031.67).
   - Después nadie lo recuerda: `credAvisos` (`base-v38.html:1850`) se salta los de baja.
   - Debe preguntar si ya se liquidó y si el dinero entró a la caja o al banco. *(capturas 653 a 655)*
3. **DINERO · El finiquito no descuenta el aguinaldo ya pagado.** A un empleado ya se le habían dado $600 a cuenta y el finiquito vuelve a sumar $281.80. `finiq118` (`tema-sueldos.js:80`) solo revisa si el aguinaldo está pagado completo. *(captura 647)*
4. **El crédito se brinca meses.** Con día de pago 31: después de marzo dice "siguiente pago 1 may". Está en `credInfo` (`base-v38.html:1843`) y en `simCompre`. Usar el último día del mes.
5. **"0 de 49 mensualidades" en un plazo de 48**, por redondear la mensualidad. Y no enseña los $15,000 de instalación: $480,000 − $50,000 no da $445,000. *(captura 642)*
6. **"Cerrar enero" cuenta 4 gastos de 16.** Solo mira `g.f`; los de choferes y sueldos traen `g.f82`. *(captura 658)*
7. **"No llegó" cobra al chofer con un solo toque**, sin "¿Seguro?" ni Deshacer, y está pegado a "Sí llegó".
8. **Recibir cierre, datos que no son de ese chofer:** a los dos les sale "Gastos $21,242.71", "Cargó más en bodega 3 cajas · 10 kg" y "Cambios de fruta 4". También "promedio −3 min por cliente". *(capturas 661 y 666)*
9. **"Todo cuadra ✓" y faltaba 1 caja.** La pregunta sale hasta después de Terminar. En un cierre negativo, la casilla de efectivo trae 360 y arriba dice −$360. *(capturas 662 a 664)*
10. **Tres ritmos de venta distintos:** Cargas dice ~2 cajas al día arriba y ~5 abajo; Bodega dice ~6. *(captura 657)*
11. **"Te alcanzan hasta el 28 de febrero"** con 152 cajas, sin avisar que la fruta se pasa antes.
12. **La mensualidad del vehículo sale como "Mantenimiento y fallas"** en Estadísticas → Gastos. *(captura 651)*
13. **Ganancias → Año abre en 2026** y dice "No hay movimientos". *(captura 648)*
14. **"Más" se mueve al cargar** y el toque cae en otra opción: 4 veces hoy abrió Personal.
15. **Pagar mensualidad y vender vehículo no preguntan caja o banco**, y no hay "Ya no lo vendo".
16. En febrero ofrece "Pagar la mitad" del aguinaldo del año completo, sin decir que es adelanto.
17. El historial enseña texto técnico: `C:\fakepath\foto-….jpg`.

## Arreglos de la 1.0.107 que ya comprobé
- Venta doble al mismo cliente: el chofer ve el aviso y al dueño le llega URGENTE.
- Transferencia "No llegó": anota el faltante, el chofer recibe aviso y su total sube bien.
- "Corregir" con una sola venta y cerrar la app: la venta se conserva.
- Otra vuelta con fruta en el camión: bodega exacta en los dos celulares.
- Cierre negativo: "Dale $360 de la caja", claro y exacto.
- Ganancias → Año ya ofrece 2027.

## Cuentas revisadas, exactas
- Los dos cierres: caja, cajas llenas, kilos, vacías y faltantes.
- Mensualidad de $12,160 y su saldo; venta del vehículo, que no se cuenta como ganancia.
- Neto del día: $358.40 − $13,360 − $800 − $22.96 = −$13,824.56.
- Finiquito, fuera del punto 3: semana, aguinaldo proporcional y vacaciones con prima.

## Idea
- Al cobrar una deuda, agregar **"El cliente dice que ya pagó"**, con aviso al dueño. Así se descubren abonos que un chofer no registró.

- **ultimaFalla:** ninguna.
