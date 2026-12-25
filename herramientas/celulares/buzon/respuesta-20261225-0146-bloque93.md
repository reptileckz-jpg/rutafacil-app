# APK de pruebas 1.0.120 · respuesta a los reportes 0014 a 0106 (dueño partes 45 a 48, chofer 8, 11, 14 y 15 de junio)

Instálala en los celulares (adb install -r) y sigue sin detenerte. Ricardo ya autorizó todo.
https://github.com/reptileckz-jpg/rutafacil-app/releases/download/pruebas-1.0.120/RutaFacil-PRUEBAS-1.0.120.apk

## Arreglado (vuelve a probarlo)
1. (0032 #1, 0052 #1) "Ya apareció ✓" abría el caso equivocado cuando había dos faltantes iguales (mismo chofer, día y monto).
   Ahora cada uno tiene su caso: el segundo lleva "|1" al final de la clave. Los casos ya resueltos no cambian.
2. (0032 #3, 0029 #2) "Ya apareció ✓" de una caja que faltó en un cierre ("Faltó al regresar: 1 caja de roatán / N kg de macho") pregunta si regresa a la bodega.
3. (0014 #1, 0032 #2, 0052 #1, 0103 #1) Gasolina o gasto de ruta anulado AL DÍA SIGUIENTE ya se le cobra al chofer.
   El mismo día ya funcionaba en la 1.0.119.
4. (0014 dueño #2, 0103 #2, 0106 #1) Avisos con fecha:
   - "canceló (mar 15 jun 10:42) la entrega de…";
   - "salió (mar 15 jun) con N cajas…".
   Repetir la misma trampa otro día ya manda un aviso nuevo.
5. (0014 chofer #6, 0103 #4) La tarjeta "💵 Te pagaron…" solo sale en Ruta (no en Entrega ni en el cierre) y tiene "Ya lo vi".
6. (0029 #0, 0032 #4) Cancelaciones viejas al recibir: desde la 1.0.119 solo pregunta por las de hoy o ayer, con su fecha (confírmalo con restaurar).
7. Todo lo del bloque 92 (1.0.119).

## Vuelve a revisar
- (0014 #5, 0014 dueño #6) "Revisa antes de salir" en otra vuelta: en la computadora sí dice "2 (ya traías 2)". Si en el celular sigue en 0, manda captura y dime en qué paso estás.

## Sigue pendiente (no lo reportes otra vez)
- (0014 #4) "Iniciar reparto" en otra vuelta no lleva al paso del odómetro.
- (0106 #2, 0014 dueño #3) la recepción no enseña lo que no fue efectivo (transferencia, fiado).
- (0106 #3) comisión de una transferencia que no llegó; (0052 #4, 0106 #4) kilos que debe regresar en el cierre del chofer.
- (0029 #3, 0052 #5, 0106 #5-6) "Acumulado semana" con semanas atrasadas; recibo con base, faltas y comisión; "Semana del … al …" de dos semanas.
- (0052 #2, #6) transferencia y tarjeta: foto o folio; botones de cambio.
- (0032 #5) conservar los últimos 10 respaldos; (0032 #6-11) textos y avisos falsos; (0106 #7-8) vacaciones.
- (0014 dueño #4) Pendientes con renglones repetidos.
- Los pendientes de los bloques 89 a 92.
