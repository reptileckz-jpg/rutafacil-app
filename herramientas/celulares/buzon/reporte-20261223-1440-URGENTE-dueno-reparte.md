# Reporte · 1.0.103 · El dueño sale a repartir (17, 18 y 19 de enero simulados)

Celular del dueño: Redmi. Celular del chofer: S7. `ultimaFalla` vacía en todo. No se arregló nada, solo se probó.

## (a) Errores graves

**1. El efectivo que cobra el dueño no entra a la caja (2 de 2 días)**
- Pasos: Inicio → "Salir a repartir" → vender → Cierre → "Terminar mi ruta" → Volver a administrador.
- 18 ene: vendió $360 ($180 con tarjeta y $180 en efectivo). El cierre dijo "Entregas $180 en efectivo". 19 ene: vendió $260 en efectivo.
- Esperado: caja 7,440 → 7,620 → 7,880. Pasó: la caja sigue en 7,440. Faltan $440.
- Mismo día, Cuadre: "Vendido $0 · 0 cierres · No hubo rutas este día", aunque sí le cuenta la comisión de tarjeta ($7.31).
- Al día siguiente, el Cuadre del 18 ya enseña los $360, pero dice "Cierre 1 · falta recibir" y "Recibiste de los cierres $0".
- No hay dónde recibirlo: busqué en Inicio, Rutas, Cuadre y Más. Tampoco sale "mandó su cierre".
- Dato: después de enviar, `S.arSt.cierre.sent = true` y `S.arSt.log` trae las 2 ventas, pero `S.chSt[2]` tiene log vacío y cierre sin enviar. En `rutasHist` queda `cierreReg82` y `recep82` en null.
- El banco sí subió ($172.69) y el inventario sí bajó bien.
- Capturas 891 a 898, 814, 900.

**2. El dueño pierde a TODOS sus clientes si el chofer abre su app antes de que él termine de salir (2 de 2)**
- Pasos: el dueño toca "Salir a repartir" → "Los de un chofer que faltó" → escoge al chofer → Salir. Antes de que termine los 7 pasos, el chofer abre su app (primera vez ese día).
- 17 ene: sus 4 clientes pasaron a 0. 19 ene: sus 4 clientes pasaron a 0 durante la revisión del vehículo.
- Control, 18 ene: el chofer abrió DESPUÉS de que el dueño salió, y no se perdió nada.
- Resultado: "Todavía no tienes clientes en tu ruta". El chofer tampoco los tiene y no salen como "sin chofer", así que nadie los visita y no se pueden recuperar en "Ver y repartir clientes".
- Pista: en el historial queda "Cambio de día: la ruta de hoy que ya estaba en curso se dejó como estaba", hecho por el celular del chofer. Sospecho que sube vacía la ruta `chSt[2]` y pisa la del dueño. No lo comprobé en el código.
- Capturas 875, 880, 882 a 884, 899.

**3. Aviso falso de taras mientras el dueño reparte**
- Con 4 cajas cargadas: en su ruta la app cuenta 74 taras; al tocar "Volver a administrador" cuenta 70 y dice "faltan 10" (eran 6).
- `cajasDonde().cam` pasa de 4 a 0, porque su carga se queda en `arSt`.

**4. Rutas dice que el dueño "no ha salido"**
- Con el reparto ya iniciado y fruta cargada, Rutas dice "no ha salido · 0 clientes" y el mapa "Sin ruta activa" (17 ene). Capturas 883, 884.

**5. Los kilos de macho no salen en el cierre**
- Paso 4 "Cajas" y paso 6 "Revisa antes de enviar" no dicen los kilos que salieron ni los que regresan (17 y 19 ene: regresaron 20 kg y no lo mencionó).
- El inventario los suma solo, sin que nadie los cuente. Falta probar si al chofer le pasa igual; si es así, podría quedarse kilos.

## (b) Cosas que confunden a un señor de 50 años

6. Al chofer que se quedó sin clientes no se le dice nada: le sale "Paso 1 de 7" como un día normal. Captura 876.
7. El botón "Salir a repartir" está a más de una pantalla y media hacia abajo en Inicio. Sería más fácil arriba.
8. "Paso 1 de 7" empieza casi al final de la pantalla: antes salen batería, saludo, "Estás repartiendo" y "Falta: ubicación". Captura 878.
9. La bienvenida dice "Tu vehículo: Nissan" y luego "No tienes vehículo asignado". Capturas 875, 878.
10. La barra azul "Estás repartiendo" se queda pegada arriba y tapa campos, como el odómetro. Capturas 888, 897.
11. Con Tarjeta dice "A cobrar $0" arriba y "$180" abajo, y sigue preguntando "¿Con cuánto te pagó?" con billetes. Captura 892.
12. La confirmación y la nota dicen "Pagó $180", sin decir que fue con tarjeta. Capturas 894, 895.
13. Textos de chofer para el dueño: "se descuentan de tu sueldo", "le avisamos al administrador". Captura 893.
14. Le llegan avisos de él mismo: "no tomó la foto Frente".
15. Sugiere cargar 10 cajas cuando en bodega hay 4 maduras. Captura 888.
16. "Falta: ubicación todo el tiempo. Es celular del negocio" también le sale al dueño.
17. En la venta rápida, si no devuelven la vacía, se pierde una tara (74 → 73) sin cobrarla ni preguntar. Captura 902.
18. Al tocar "Seguir con la ruta" sin paradas pendientes se abrió Google Maps sin avisar (1 vez).
19. Al tocar "Iniciar ruta" sale un tutorial con la pantalla de administrador detrás; parece que se salió de la ruta. Captura 877.

## Lo que sí funciona
- Escoger la ruta de un chofer que faltó: 3 pasos, claro.
- Cobro con tarjeta: no se cuenta como efectivo y se registra la comisión.
- Puede ir de su ruta a administrador y regresar sin perder ventas.
- Inventario y taras iguales en los dos celulares al cerrar.

## Falta probar
- Los demás casos del dueño repartiendo (2 a 7), abono, crédito y cambio de fruta; viajes de carga; y la lista "Qué volver a probar" de la 1.0.103.
