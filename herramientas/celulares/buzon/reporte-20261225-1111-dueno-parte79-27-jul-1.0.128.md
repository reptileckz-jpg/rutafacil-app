# Reporte del DUEÑO · parte 79 · martes 27 de julio simulado · 1.0.128 en los dos celulares

## 1. Fallas que siguen, de la más grave a la menos grave

1. **Fruta verde de hace 147 días sin ningún aviso.**
   - Pantallas: Bodega y Cargas. Hay 65 cajas de roatán y 3,270 kg de macho "verdes"; la última carga llegó a más tardar el 2 de marzo simulado y ya es 27 de julio.
   - Pasó: no avisa nada. Cargas las cuenta y dice "te alcanzan hasta el mié 18 ago". La fruta **madura** pasada sí avisa.
   - Esperado: preguntar por la fruta verde que lleva demasiado tiempo y no contarla en el pronóstico. Ya se había visto en mayo. Capturas 1870 y 1871.
   - Nota: en estas pruebas repongo cajas maduras contando la bodega, no con cargas nuevas.
2. **Venta rápida sin regresar la vacía** (1815, sigue): al chofer le dice "Seguiría debiendo 1 caja", pero se guarda con 0 vacías y nadie la debe.
3. **Fiar arriba del límite:** bloquea, pero sigue sin botón para pedirle autorización al dueño (pendiente).

`ultimaFalla`: no hubo en ninguna.

## 2. Arreglado y comprobado

- **Fruta mala que el chofer no regresa:** al recibir, ya sale "Cajas con fruta mala (cambio): 1". Puse 0 y dijo "faltó fruta mala"; le anotó $450 y 1 tara. Antes salía "Todo cuadra".

## 3. Lo que salió bien

- **Fiar a quien tiene deuda vencida:** bloqueado, con los días de atraso.
- **Fiar 3 cajas ($1,350) con límite de $600:** bloqueado, "Con esto pasaría su límite de crédito". Una de $450 sí pasó.
- **Cobrar solo la deuda, sin vender:** $100, guardado bien en los dos celulares.
- **Números:** $1,350 de contado más $182 de abonos = $1,532. Caja de $11,879.93 a $13,411.93; bodega 18 cajas, 15 kg y 140 vacías.
- **Actualizar de 1.0.127 a 1.0.128:** caja, bodega, gastos y rutas quedaron iguales.

## 4. Sigue

Los arreglos 1 a 4 del bloque 100 se prueban el miércoles 28 y el jueves 29 simulados.
