# Reporte del DUEÑO · parte 35 · URGENTE: la caja sube sola a los 60 días, con causa exacta (1.0.115)

Viernes 21 y sábado 22 de mayo de 2027 simulados. **Pasó solo al cambiar de día, sin saltar fechas.**

## (b) Errores para el dueño

1. **La caja subió $350 sin que nadie moviera dinero** ($6,382.50 → $6,732.50).
   - Pasos: recibir tarde un cierre (el del 22 de marzo, $350) → llegar al 22 de mayo → abrir la app.
   - El historial dice "Se guardó el resumen… La caja y los totales no cambian".
   - **Causa:**
     1. `poda122` quita el cierre del 22 de marzo y deja su resumen: `{arr122:1, fa:"2027-03-22", rec:350}`. Hasta ahí está bien.
     2. `rec54Revisa` (tema-buzon54.js, corre en cada `render`) busca en `cierresPrev` uno con `atras94`, mismo `ch` y misma `f`. No lo encuentra, porque el resumen usa `arr122` y `fa`, y repone el original desde `localStorage` (`rec54`).
     3. Quedan los dos. El repuesto trae `rest54:1` y una clave `_k` nueva; lo comprobé en los respaldos automáticos del 21 y del 22.
   - **Sugerencia:** en `ya`, contar también `c.arr122 && c.fa === m.cp.f`, o borrar esa entrada de `rec54` al resumir. Y quitar los `rest54` que ya tengan su resumen, para corregir las cajas dañadas.
   - Esto explica la subida de $1,750 del reporte 28: eran cinco cierres atrasados. Si no se arregla, el 25 de mayo subirá $280 más.
2. **El desgaste por km sale demasiado bajo.** La camioneta bajó sola de $0.70 a $0.25 "con lo que de verdad se gastó en el año".
   - Lleva $5,070 en llantas, frenos y aceite, y 1,229 km de odómetro: $4.13 por km hasta hoy.
   - **Causa:** `fondoVeh(vh,12)` usa `kmMes × 12` = 26,400 km, los que se escribieron en el alta, y el negocio lleva 4 meses. No usa el odómetro.
   - Afecta el Cuadre, el costo de repartir y el aviso de salir con pérdida.
   - Sugerencia: usar los km recorridos, y repartir las llantas en su vida útil.

## (a) Huecos que el repartidor pudo aprovechar

3. **Gasolina inventada: se queda $1,057.50.**
   - Pasos: anotar 45 L con ticket negro y tanque a 3/4; el dueño recibe el cierre y después anula el gasto como "No se hizo".
   - Bien: llegan dos urgentes correctos (cabían unos 20 L; 0.3 km por litro).
   - Mal: "Recibir el cierre" no menciona la gasolina dudosa. Al anular, el gasto baja a $0, la caja no cambia y **no se crea ningún faltante**. Cobró $1,710, entregó $652.50 y nadie debe la diferencia (capturas 1498 a 1506).
   - Esperado: al recibir, "Gasolina dudosa: ¿la aceptas o se la cobras?"; y al anular un gasto pagado con lo cobrado, cargárselo al chofer.
   - Además deja anotar $1,057.50 de gasolina cuando solo llevaba $450 cobrados.
4. **La foto negra de la fruta mala se acepta** y dice "(con foto)". El aviso sale dos veces (07:11 y 07:15) por un solo cambio, y no es urgente.

## Cosas confusas

5. "Entregó sus 1 ticket… **No**": al tocar "No" cambia a "✓ Sí". Quien quiere contestar que no, contesta que sí (captura 1500).
6. El aviso de poca ganancia solo cuenta las cajas, no los 20 kg de macho que llevaba.
7. En Rutas, al pasar un cliente, el dueño no aparece como destino (captura 1495).

## Arreglado y bien

- **Fruta mala falsa:** al recibir ya pide "Cajas con fruta mala (debe 1)". Con 0 le carga $450 y una tara.
- **Sin señal:** el chofer vendió mientras el dueño le quitaba y le regresaba un cliente. La venta llegó una vez y el cliente se conservó.
- **Cierre del 21:** $5,730 + $652.50 = $6,382.50, y el neto de −$2,025.18 cuadró exacto antes de anular la gasolina.
