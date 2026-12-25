# Reporte del DUEÑO · parte 65 · 13 y 14 de julio simulados · 1.0.124

## 1. Fallas, de la más grave a la menos grave

1. **La venta del dueño del 12 de julio sigue fuera del Cuadre** (completa la parte 64, punto 2).
   - Dos días después, el Cuadre del 12 sigue en $0 vendido y $0 recibido. La semana del 11 al 14 no sumó esos $450, aunque la caja sí los tiene.
   - Además salió un URGENTE falso contra el dueño: "salió con el odómetro en 100,068 km y el último registrado de Nissan era 91,150 (8,918 km que nadie anotó). ¿Lo usó fuera del trabajo?". Mezcla el odómetro de un vehículo con el otro, por la misma copia dañada de la ruta.
2. **La segunda vuelta sigue sin avisar que sale a perder** (0545 #3, 0601 #5).
   - Pasos: hacer la vuelta 1, mandar el cierre, pedir otra vuelta, subir 1 caja y salir.
   - Se probó sin clientes pendientes (día 13) y con 2 pendientes (día 14). En ninguno hubo ventana para el chofer ni URGENTE para el dueño.
   - **Causa probable, sin comprobar en pantalla:** el aviso solo escucha el botón `sviniciar` (`tema-buzon86.js:1100`). Después de mandar el cierre se entra por reabrir la ruta y "¿Cuánto cargaste?" (`l40.js:81`, `l32.js:48`), que no pasa por ahí.
   - Sugerencia: revisar también al guardar esa carga.
3. **"Pagos de hoy" muestra pagos de otros días.**
   - Pasos: Clientes, abrir a una clienta que debe, Cuenta.
   - Esperado: solo los pagos del día. Pasó: el 14 de julio dice "Pagos de hoy: $200", y ese pago es del 8 de julio. El dueño puede creer que ya le cobraron.
   - **Causa:** `base-v38.html:421` y `l2.js` filtran `S.cobros` por cliente, no por fecha. Capturas 1819 y 1820.

`ultimaFalla`: no hubo en ninguna.

## 2. Cosas confusas

4. Cuando no se puede entregar, el chofer tiene "Cerrado" y "Cerró el negocio", que se parecen mucho, y no hay "No estaba". "Cerrado" no pide foto.

## 3. Lo que ya quedó bien

- **Kilometraje corregido (0601 #3):** se bajó de 91,150 a 91,145 y al chofer le sugirió 91,145.
- **Aviso de la primera vuelta (0601 #4):** con 4 cajas, "ya no pierdes, pero solo deja ~$3.72"; con 2 cajas y 10 kg, "pierde ~$73.16". Cuenta los kilos y al dueño le llegó el URGENTE.
- **Día 13:** dos vueltas en un cierre, $2,250. Caja $7,150.45, bodega 1 caja, 40 kg y 88 vacías.
- **Día 14:** $1,080 en efectivo y $450 por transferencia. Caja $8,230.45, bodega 12 cajas, 30 kg y 91 vacías.
- **Transferencia:** Inicio pregunta "¿Te llegaron estas transferencias?". El banco subió de $799.46 a $1,249.46 solo al contestar "Sí llegó".
