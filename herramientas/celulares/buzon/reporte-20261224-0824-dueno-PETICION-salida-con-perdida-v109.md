# Dueño · 1.0.109 · petición del dueño del negocio y fallas graves del 5 de febrero simulado

## PETICIÓN (escrita hoy por el dueño del negocio)

"Al repartidor, cuando ir a entregar pocas cajas no deja utilidad, no debería dejarlo salir, o sí pero con autorización, así como el crédito."

Cómo está hoy: `viaje160` (tema-cuadre.js) solo avisa, y lo hace cuando el chofer YA salió.

Cómo lo entiendo:

1. En el paso 7 "Revisar", antes de "Iniciar reparto": si la vuelta sale con pérdida, el botón se cambia por "Pedir autorización para salir".
2. Al chofer se le dice en palabras sencillas: "Con 4 cajas esta vuelta no deja. Mínimo: N cajas. Sube más o pide autorización". Sin enseñarle costos ni sueldos, como ya se hace.
3. Al dueño le llega como el permiso de mayoreo: quién, cuántas cajas y kilos, cuánto se perdería y el mínimo, con "Sí, que salga" y "No". Debe quedar en "Lo que pasó hoy".
4. Crédito: igual, con autorización del dueño. Ya existe "permiso para fiar"; estamos probando si frena al pasarse del límite.

Cuidado antes de bloquear:

- **La cuenta ignora el macho.** Solo usa cajas de roatán; los kilos cargados no suman ganancia. Así bloquearía salidas que sí convienen.
- Cuenta todo el sueldo del día en la primera vuelta. Con precio 290 y costo 243.60 cada caja deja unos $46; con sueldo de $300 pediría unas 8 cajas o más y casi todas las salidas de esta prueba (4 cajas) quedarían bloqueadas.
- Falta decidir qué pasa sin señal o si el dueño no contesta. Eso lo debe contestar él.

## De lo más grave a lo menos grave

1. **El permiso "solo recibir cierres" no limita al encargado.** Con ese único permiso cambió el precio de 290 a 291; se guardó al salir del cuadro. Al dueño no le llegó aviso y el historial solo dice "Dato: 291". También ve Neto, Ganancia y costos (la app promete "No ve ganancias"). Ya vienen sueldos y pagos en la siguiente APK; faltan precio, ganancias y el punto 2. Captura 790.
2. **"Sí, lo pagué de la caja" saca $438,031.67 con un toque.** Tarjeta nueva del crédito del vehículo vendido: no confirma, no deja corregir el monto, no revisa si alcanza (había $378,392.83), no ofrece banco y también le sale al encargado. Leído en el código y visto en pantalla; no lo toqué. Captura 782.
3. **El finiquito perdona deudas.** CHOFER con baja hoy: semana $1,500, debe $1,868.63. El finiquito daría $782.22 (aguinaldo 380.43 + vacaciones 401.79) sin restar los $368.63 que faltan, y al pagarlo pone todos sus faltantes como cobrados. Esperaba $413.59. Calculado con una copia, sin pagar.
4. **Pago por día regala el día de hoy.** Con 4 rutas cuenta 5 días ($1,500 en vez de $1,200) aunque hoy no haya salido. `diasRuta82` usa `rutaViva120(id)` como sí/no, pero esa función devuelve los datos del celular siempre; hay que ver si la salida está iniciada. Por código, tampoco contaría los días de viaje de carga.
5. **El préstamo no le aparece al chofer.** Le presté $600 a FOLD en 2 pagos: al dueño le sale "pago 1 de 2 - $300", pero al chofer solo le suman los faltantes y no recibe aviso.
6. "Cargó más en bodega 4 cajas · 10 kg" sigue saliendo en todos los cierres, también en el del 5.
7. Historial: "Empezaron las vacaciones" sale 3 veces, una por celular.
8. El préstamo dice "Paso 1 de 4" y luego "Paso 3 de 5".

## Arreglos de la 1.0.109 que ya probé

- Multa en el Cuadre: bien (2 de febrero, neto -1,168.46).
- Cierre recibido: "Gastos $0, Ganancia $32.80", bien.
- Crédito día 31: 30 de abril y plazo 48, bien.
- Cerrar el mes: 16 gastos de enero y ninguno sin fecha, bien.
- Finiquito con aguinaldo a cuenta: bien.
- Vender vehículo con crédito: la tarjeta sale (ver punto 2).
- Pago por día: el que no tiene rutas sale en $0, pero ver punto 4.
- Faltan: reabrir cierre, la última pregunta del cierre y "No llegó" con "¿Seguro?".

## También funcionó

La vacación empezó sola con su precio (290/19). Préstamo: la caja baja $600 y no cuenta como gasto. Extra de $150 y adelanto de $200: $1,200 exactos. Permiso de mayoreo claro y con aviso.

## Aviso

El dueño del negocio pidió ir parando las pruebas en el Fold y en el S7. El Redmi sigue.
