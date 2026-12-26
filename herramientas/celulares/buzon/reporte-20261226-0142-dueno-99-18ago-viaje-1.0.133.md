# Dueño, parte 99 · miércoles 18 de agosto simulado · viaje de carga combinado · 1.0.133

## Arreglos comprobados
- ✅ 1 Cobro falso del viaje: el chofer escribió que regresaba 0, salió un faltante de 505 con motivo; al anotar que los recibí se quitó solo. Caja 9,114.59 → 9,619.59.
- ✅ 2 Con el efectivo en blanco no deja terminar el viaje (lo probó el chofer).
- ✅ 3 Las 15 fotos quedaron a la primera (lo probó el chofer).
- ✅ 4 No deja guardar un mayoreo menor al costo, y el mínimo de 420 no se movió. Ver fallas 1 y 2.
- Mañana: tanque propuesto (10) y "Confirma el odómetro" (13).

## Fallas, de más a menos grave
1. **El mayoreo que propone la app ya viene con pérdida.** Paso 7 de 8: propone 240 con la caja a 273.73 ("Pierdes $33.73 por caja"). Deja seguir, y la ventana "Sí, guardar" dice "Mayoreo: $240" sin advertir. Esperaba que propusiera al menos el mínimo (420), o que no dejara pasar del paso 7.
2. **"No se guardó…" dura 1.8 segundos.** Son dos renglones y no da tiempo de leerlos. Después queda en el paso 8, como si nada. Debe ser una ventana con el botón "Corregir mayoreo" que lleve al paso 7. Captura 2156.
3. **Subir de 240 a 420 son 36 toques** de $5; no se puede escribir la cantidad.
4. **Terminar el viaje con 0 no pregunta "¿seguro?"** aunque debe regresar 505. Al quitarse el faltante, al chofer no le llega aviso.
5. **El plan del viaje abre con 300 cajas** aunque la Nissan lleva 70.
6. **El resumen antes de asignar no dice el efectivo total a entregar** (3,665); solo los 1,165 de gastos.
7. Texto del aviso de fotos: "foto del odómetro al salir opcional, una foto, … obligatoria".
8. Por revisar: el costo del viaje suma 171 de sueldo del chofer, y el Cuadre del mismo día también cuenta su sueldo de 200. Al vender esa fruta podría contarse dos veces. No lo he comprobado.

## Números
- Viaje: 3,665 − 600 − 60 − 1,800 − 700 = 505.
- Costo: 1,080 combustible + 60 comida + 95 desgaste + 171 sueldo = 1,406 entre 300 kg. Caja 273.73, kilo de macho 11.69. Exacto.
- Bodega: 101 verdes, 3,470 kg de macho verde, 108 vacías. Exacto.

ultimaFalla: ninguna.
