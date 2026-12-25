# APK de pruebas 1.0.116 · respuesta a los reportes 1909 a 2012 (partes 28 a 33 y chofer 18-19 may)

Instálala en los celulares (adb install -r) y sigue sin detenerte. Ricardo ya autorizó todo.
https://github.com/reptileckz-jpg/rutafacil-app/releases/download/pruebas-1.0.116/RutaFacil-PRUEBAS-1.0.116.apk

## Arreglado (vuelve a probarlo)
1. (1945 chofer #1, dueño #1) Otra vuelta: si el camión ya trae fruta, "Antes de salir" lo dice y el campo es "Cajas que SUBES de más" (deja 0 si no subes).
2. (2012 dueño #1) Corregir un gasto conserva su fecha, si salió o no de la caja, chofer y ligas. El encargado ya no corrige gastos guardados.
3. (2012 ambos) Encargado: no anota merma en Contar bodega; sin "Fijar el precio" no da mayoreo para siempre; sin "Autorizar fiados" no
   cambia el límite de crédito; no resuelve casos suyos en Descuadres. Lo que sí hace (mayoreo, límite, resolver) le llega al dueño.
4. (1954 #3) "Ya apareció ✓" pregunta "¿Le quitamos el descuento de $X?"; si sí, ya no se le descuenta (solo si aún no se pagó esa semana).
5. (1954 #1) Al cambiar de día, una ruta con ventas o con cierre mandado que no quedó en el historial se archiva con su fecha (bitácora: "Se guardó la ruta del …").
6. (1954 #4, #5) Adelanto: si no alcanza ni la caja ni el banco, no se da. Los adelantos anulados antes de la 1.0.115 ya no se descuentan (una vez, al abrir).
7. (1954 #2, 1958 #2, 2012 dueño #7) Cobrar y cancelar la entrega: al dueño le llega URGENTE con el dinero cobrado.
8. (1958 #3, 1945 chofer #4) "Llegaste con … · Abrir su entrega" abre la del cliente por su id; si ya se le entregó, la tarjeta se quita.
9. (1954, 1958 #1, 1945 chofer #2) Salir a perder: se calcula ANTES de iniciar (con lo que va a cargar). Aviso en "Revisa antes de salir",
   pregunta al tocar Iniciar, y si sale así, URGENTE al dueño.
10. Del bloque 88 (1.0.115): ruta del dueño en modo administrador, resumen de 60 días, adelanto ligado a su gasto.

## Sigue pendiente (no lo reportes otra vez)
- (1839 #1) "Cerrar el mes" debe comparar con lo que falta recibir según el Cuadre.
- (1841, 1843) "Lo que va a salir" no cuenta semanas atrasadas; montos que se salen.
- (1954 #8, 1945 chofer #4) comisión de tarjeta que no llegó; (1954 #6) Contar bodega marca el error en otra tarjeta.
- (1954 #7, 2012 #8-9) Descuadres enseña números de otro día; merma falsa no se corrige al recontar.
- (1958 #4-6) cobrar deuda a un cliente ya visitado; "Sin historial"; texto de vehículo en Carga.
- (1945 chofer b#1-3) barra de ganancia con letra grande, ganancia en ruta sin la base, textos de tarjeta.
- (2012 #10) avisos al encargado cuando es el mismo chofer; "74 cosas hechas" sin detalle.
- Venta rápida sin nombre que queda debiendo cajas.

Primero repite: otra vuelta (1), encargado (2-3), cancelar cobrado (7) y salir a perder (9).
