# Reporte del DUEÑO · parte 36 · URGENTE: si se cierra la app, el dueño pierde su ruta y sus cajas (1.0.115)

Sábado 22 y lunes 24 de mayo de 2027 simulados.

## (b) Errores para el dueño

1. **Se cierra la app a media ruta del dueño y ya no puede continuarla.** Es muy probable que explique parte de los cierres y ventas del dueño que se perdían.
   - Pasos: el dueño sale a repartir con 3 cajas en un vehículo → se cierra la app (batería, Android o deslizarla) → abrirla → entra como administrador → "Mi ruta de hoy · 1 cliente".
   - Esperado: seguir en la ruta, con sus 3 cajas.
   - Pasó: sale "Iniciar el día" en blanco, con 0 cajas y otro vehículo. La bodega sigue sin esas 3 cajas. "Volver a administrador" y entrar otra vez no la recupera.
   - Al iniciar de nuevo con 3, la bodega bajó de 12 a 9: **salieron 6 y la camioneta tiene 3**.
   - **Causa:** al reabrir, `S.arOn` y `S.arSt` están vacíos y la ruta viva queda en la raíz, con `chofHoy = 2` y `role = admin`. `arentrar` (base-v38.html, línea 3644) hace `S.arSaved = arPack()`, que guarda la ruta viva como si fuera del administrador, y luego `arLoad(S.arSt || arNuevo())` carga una en blanco.
   - **Sugerencia:** en `arentrar`, si no hay `arSt` y la raíz es del dueño (`chofHoy` = dueño, `rutaDia80` = hoy y `salida.ok`), usar esa ruta y no `arNuevo()`. Y guardar la ruta en `arSt` y `chSt` al salir, no solo al volver a administrador (capturas 1513 a 1515).
2. **El precio de hoy cambia días ya cerrados.** El jueves 20 cerró con −$1,216.15 y una comisión de $7.14 por un abono. Al fijar $450 el viernes, esa comisión pasó a $4.44 y el jueves a −$1,213.45.
   - Causa probable: la comisión del abono divide entre el precio de hoy. Debe usar el de la venta que se está pagando y quedarse fija.
3. **El resumen de 60 días quedó detenido.** El 24 dice dos veces "No se resumieron los días viejos: la caja habría cambiado de $4,032.50 a $3,682.50". Protege la caja, pero no quita los $350 repetidos de la parte 35 ni vuelve a resumir. Hay que limpiar primero los `rest54` repetidos.
4. **Al chofer no se le explica un pago de $0.** La cuenta es correcta ($1,200 + $144.44 − $1,680; quedan $335.56), pero él solo ve "Se te descuentan $335.56 · 1 faltante", con fecha de hoy. No ve que ya le pagaron, su base, su comisión ni los 5 cobros.
5. El desglose dice "11 cajas" cobradas; fueron 10 y un abono.

## Probado y bien

- **Nómina del 22:** $0, $1,500, $1,200 y $0. La caja bajó exacto de $6,732.50 a $4,032.50 y la semana es la suma de sus días (−$6,584.39).
- **Aguinaldo a la fecha:** $171.43 × 15 × 142 / 365 = $1,000.39, exacto.
