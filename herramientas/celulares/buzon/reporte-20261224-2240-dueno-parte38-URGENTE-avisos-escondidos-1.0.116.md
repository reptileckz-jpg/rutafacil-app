# Reporte del DUEÑO · parte 38 · URGENTE: Pendientes esconde avisos urgentes (1.0.116)

Del 24 al 28 de mayo de 2027 simulados.

## (b) Errores para el dueño

1. **Pendientes e Inicio esconden avisos urgentes de dinero.** De 140 avisos faltan 28; **18 son urgentes**.
   - Pasos: el chofer sale con 1 caja (urgente de pérdida) → cobra $450 a un cliente y cancela la entrega → el dueño abre Inicio y Pendientes.
   - Esperado: ver los $450 cobrados y cancelados.
   - Pasó: el aviso existe en los datos, pero no sale en Inicio ni en ninguna sección de Pendientes (capturas 1537 a 1541).
   - **Causa:** `c30Items` (tema-centro30.js) quita repetidos con una clave que corta el título en el primer `·` o `(`. Los avisos nuevos empiezan con `URGENTE · `, así que todos tienen la clave `urgente` y **solo se ve el primero**. El de la pérdida tapó los del cobro cancelado.
   - También se tapan entre sí gastos distintos del mismo chofer (estacionamientos de $30, $40 y $60; ponchaduras de $900 y $1,200) y viajes distintos con el mismo proveedor.
   - Además, `hoyCard92` solo da prioridad a los que empiezan con `URGENTE:`, no con `URGENTE ·`.
   - **Sugerencia:** comparar el texto completo, sin cortar; usar un solo formato (`URGENTE: `) y poner primero los de hoy.
2. **Cobrar y cancelar manda dos avisos casi iguales.** l14.js (línea 16) le agrega el motivo al aviso viejo y tema-buzon86.js (línea 333) lo vuelve urgente, además del nuevo.
3. **Los avisos de hoy quedan detrás de los viejos.** En Personal, el de la salida con pérdida es el 16 de 42 y se ven de uno en uno.
4. **El resumen de 60 días sigue detenido** el 25, 27 y 28 por los $350 repetidos (parte 35). Ya vi que el arreglo está subido.
5. "Lo que pasó hoy" repite cada día "El desgaste de Nissan cambió de $0.70 a $0.25 por km".
6. En Inicio con letra grande, el botón **+** y la flecha de bajar tapan los números de la tabla de precios. Inicio mide 10.7 pantallas.

## Probado y bien en la 1.0.116

- **Salir a perder:** le avisa al chofer en "Revisa antes de salir" y al tocar Iniciar; al dueño le sale arriba en Inicio. La cuenta es exacta: $66.14 − $60.84 − $200 = −$194.70, y sí hacían falta 4 cajas. Falta probar cuando no cubre ni gasolina y desgaste.
- **"Llegaste con…"** abre al cliente correcto y se quita al entregar.
- **Corregir un gasto recibido** conserva fecha, hora y caja; no se descuenta dos veces.
- **Otra vuelta** con la carga puesta una vez (1.0.115): dos cierres de $900 y $450, caja y bodega exactas, un solo día de sueldo y neto de −$705.33.
- **Ruta del dueño** sin que se cierre la app: el cierre salió, se recibieron $450 y la caja subió exacta.
