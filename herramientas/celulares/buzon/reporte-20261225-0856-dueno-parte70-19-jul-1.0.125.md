# Reporte del DUEÑO · parte 70 · lunes 19 de julio simulado · 1.0.125 · dos celulares repartiendo

## 1. Fallas, de la más grave a la menos grave

1. **La ruta dañada del dueño le cambia el vehículo al chofer y le borra la inspección** (consecuencia de la parte 69, punto 1).
   - Pasos: el dueño sale con el vehículo 2, se le cierra la app y al volver a "Mi ruta de hoy" queda con el vehículo 1. Mientras tanto, el chofer toca "Iniciar reparto" con el vehículo 1.
   - Esperado: que el chofer salga normal. Pasó: su celular se cambió solo al vehículo 2, con su odómetro, y dijo "Termina la inspección del vehículo". Cuando se corrigió la ruta del dueño, regresó al vehículo 1, pero tuvo que repetir toda la inspección.
   - **Causa:** `vehAuto90` (`l90.js`) ve el vehículo ocupado por la copia dañada, escoge otro libre y vacía `S.inspR`. Las horas coinciden: la copia dañada duró de 08:43:34 a 08:44:04 y el cambio fue hacia las 08:44.
   - Sugerencia: si la inspección ya está hecha, avisar y preguntar en lugar de cambiar el vehículo solo.
2. **URGENTE falso contra el dueño, otra vez:** "salió con el odómetro en 100,076 km y el último registrado de Nissan era 91,245 (8,831 km que nadie anotó)". Misma causa.
3. **La segunda vuelta tampoco avisó hoy** (parte 66, punto 1, sin cambio).

`ultimaFalla`: no hubo en ninguna.

## 2. Rodeo que confirma la causa de la parte 69, punto 2

- El cierre del dueño salía como "todavía no manda su cierre" y el Cuadre no lo contaba.
- Al abrir en Rutas la ruta **del otro chofer**, el Cuadre pasó solo a contar los $450 del dueño: `chofHoy` ya no era él y `rutaViva120` usó `arSt`.
- Al regresar a la ruta del dueño ya salió "Recibir el cierre". Se recibió bien: caja de $6,350.93 a $6,800.93 y Cuadre $2,250 vendido y recibido.
- Capturas 1839 y 1840.

## 3. Lo que salió bien

- **Chofer:** $1,800 en dos vueltas; bodega 5 cajas, 20 kg y 113 vacías. Exacto.
- **Dos personas repartiendo el mismo día:** la fruta y las vacías cuadraron en los dos celulares.
- **Subida de datos:** el cierre llegó a 0 pendientes en unos 8 segundos (el viernes 16 tardó más de 30).
- **Aviso útil:** "Se está quedando sin visita (falló 3 visitas seguidas)" sí le llegó al dueño.
