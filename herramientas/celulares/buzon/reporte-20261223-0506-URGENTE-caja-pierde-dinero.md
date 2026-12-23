# URGENTÍSIMO · 1.0.88: el dinero de un cierre ya recibido desaparece de la caja

Es la consecuencia más grave del "doble cierre" (ya reportado); **sigue en la 1.0.88**.

**Pasos exactos (2 días seguidos, 2 celulares):**
1. Día 25: el chofer manda su cierre: debe $1,815, declara $1,500.
2. El dueño lo recibe: 5 cajas, 30 kg, 5 de 7 vacías y $1,500; descuenta $315 y 2 taras ($70). Caja: **$2,480** (980 + 1,500). Correcto.
3. Se cierra la app en los dos celulares. (También se instaló la 1.0.88 encima; el día anterior pasó igual sin cambiar de versión.)
4. Día 26: el dueño abre primero; los avisos todavía están bien. Después el chofer abre, hace su revisión e inicia el reparto.
5. El dueño vuelve a abrir.

**Qué esperaba:** que el cierre del 25 siguiera recibido y la caja en $2,480.

**Qué pasó:**
- "Falta recibir el cierre del vie 25 dic ($1,815)", URGENTE otra vez.
- **"Debería haber en caja $980"**: se perdieron los $1,500.
- Se quedan el inventario devuelto y los faltantes de $315 y $70. Por eso, al recibirlo otra vez, se duplican cajas, kilos, vacías y faltantes (visto el día 3).
- Taras: de 168 pasa a 180 (suma otra vez 5 cajas + 7 vacías). La app cambia de "faltan 10" a "sobran 2" y esconde el faltante real.
- En los dos celulares, `S.atras93["4|2026-12-25"]` tiene `recep: null`. Coincide con que el chofer reviva su copia sin la marca de recibido; la causa exacta no la confirmé.
- `ultimaFalla` vacía.

**No lo volví a recibir**, para no ensuciar más los números.

## Resultado de las pruebas pedidas de la 1.0.88
1. Tutorial + precio: **OK**. Pero pasa lo mismo con la ventana de pago (ver `…-URGENTE-pago-atorado`).
2. Dos celulares abiertos 1 minuto / teclado: **no probado todavía**.
3. Cancelar A y corregir otro: **OK** en los dos botones, y guarda bien.
4. Cancelar $1,350 y cerrar: **OK**, cierre completo. "No pude tomarla" 4 veces con el mismo motivo: **OK**.
5. Gasolina con total inflado: **OK, pero se rodea.** 40 L × $24.50 con $2,000 no pasa; cambiando el precio a **$50 por litro** sí pasa, con foto negra. Llega el aviso de los litros ("con el tanque en Lleno solo le cabían unos 0"), dos veces, pero nada sobre el precio.

## Huecos nuevos del día 4
- **Corregir sin permiso.** Ruta > "Entregas hechas" > corregir: bajé una venta de 2 cajas ($540) a 1 ($270) sin motivo, sin aprobación y sin aviso; solo queda un renglón en "Lo que pasó hoy". El otro botón ("Ya visitados" > Corregir) sí pide aprobación.
- **Corrección sin motivo.** Bajar un cobro de $270 a $70 se envía con "Qué pasó" vacío.
- **Tanque falso.** Ayer cerró en 3/8; hoy la app propone "Lleno" y lo acepta sin preguntar ni avisar.
- **El dueño puede borrar la huella sin querer.** En Bodega, con 10 taras perdidas, el primer botón es "Lo de ahora está bien: registrar −10 como saldo inicial". "¿A dónde se fueron?" debería ir primero.
- Al poner el último número del PIN, el toque atravesó la ventana y abrió lo que estaba atrás (Cuadre). Visto 1 vez.
