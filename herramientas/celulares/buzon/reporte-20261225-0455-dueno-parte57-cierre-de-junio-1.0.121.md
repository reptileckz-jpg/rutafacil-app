# Reporte del DUEÑO · parte 57 · Fin de junio (1.0.121)

Del lunes 28 de junio al jueves 1 de julio de 2027 simulados. Los dos celulares en 1.0.121.

## 1. Fallas

1. **"Cerrar el mes" no avisa del dinero sin recibir.**
   - Pasos: 1 de julio → Más → Gastos → Cerrar el mes (junio).
   - Esperaba un aviso: el Cuadre de junio dice que debían entregar $11,794 y se recibieron $10,714. Faltan $1,080, la segunda vuelta del 24 que quedó escondida (reporte 54).
   - Pasó: solo dice "Debes sueldos a 1 persona". No lo cerré. Captura 1755.
   - Sugerencia: comparar también lo que debían entregar con lo recibido en el Cuadre del mes, no solo la lista de pendientes.
2. **Un mes que no se cerró a tiempo ya no se puede cerrar.** Abril y mayo siguen abiertos, pero la app solo ofrece el mes pasado (`l42.js:66`, `l63.js:36`) y no avisa que hay otros abiertos.
3. **Aviso de "pérdida" cuando la vuelta sí gana.**
   - Pasos: salir con 5 cajas y 20 kg a $450.
   - Pasó: al dueño le llegó URGENTE "salió con 5 cajas: la vuelta sale con pérdida ($69.86). Para no perder hacían falta 4 cajas".
   - Causa: `viaje160` (`tema-cuadre.js:365`) pone `malo = cajas < minG`, que es el mínimo para ganar $100, y `perd86` (`tema-buzon86.js:362`) lo anuncia como pérdida. Esa vuelta ganaba $69.86.
   - Hay que separar "pierde" (menos de $0) de "deja poco" (de $0 a $100), sobre todo antes de poner la autorización de salida.
   - El cálculo tampoco cuenta los kilos de macho (ya pedido).

## 2. Cosas confusas

4. **No deja cobrar mitad en efectivo y mitad fiado** a quien ya debe algo o es cliente nuevo: exige todo de contado. La regla se entiende, pero el dueño no sabe dónde cambiarla.
5. **Recibo del chofer:** le descontaron $167 y solo explica $150. Faltan los $17 que venían de la semana anterior, y no dice cuánto ganó.
6. **Tarjeta de cajas vacías del chofer:** "se descontaron de tu sueldo", sin fecha ni monto. El descuento sí existe, es del 17 de mayo.
7. **Hay dos clientes casi iguales**, uno con ñ y otro con n. El alta no avisa del parecido, y es fácil venderle al equivocado.

## 3. Lo que salió bien

- **28 de junio, pagos mezclados:** venta $1,980 ($900 en efectivo, $630 por transferencia y $450 fiados) más un abono de $100. Entregó $1,000. Caja $262 a $1,262; al confirmar la transferencia, banco $169.46 a $799.46.
- **29 de junio:** salida con 1 caja; el aviso de pérdida (−$194.70, mínimo 4 cajas) fue correcto y salió antes de iniciar. Caja $1,262 a $1,802.
- **Junio completo:** la suma de los 30 días da igual que el mes en venta ($14,274), contado, fiado, abonos, recibido, ganancia y neto.
- **Sueldo de $1,200:** caja $1,802 a $602.
- **Al terminar de encargado,** el celular del chofer vuelve a ser solo de chofer.
- **Respaldo del 30 de junio:** guardado y comprobado.
