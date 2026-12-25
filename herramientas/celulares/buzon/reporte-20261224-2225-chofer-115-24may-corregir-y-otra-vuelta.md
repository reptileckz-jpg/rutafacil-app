# Chofer (S7) · lunes 24 de mayo de 2027 · 1.0.115 · Corregir a medias y otra vuelta

Fecha simulada solo dentro de RF Pruebas. Precio: $450 caja, $18 kilo. (D) = lo confirmó el dueño. Hoy no hice trampas: probé si la app cuadra con un chofer honesto. `ultimaFalla`: no la revisé.

## (a) Huecos
Ninguno probado hoy.

## (b) Errores y cosas confusas

**1. Otra vuelta pregunta la carga dos veces y la revisión dice 0**
1. Con el primer cierre recibido: Ver opciones extra > Iniciar otra vuelta.
2. En "¿Cuánto cargaste?" puse 2 cajas y foto. "Carga extra registrada: 2 cajas".
3. La pantalla "Revisa antes de salir" dice **"Cajas de roatán: 0"**.
4. "Iniciar reparto" pide confirmar el odómetro. Al regresar, el paso 6 "Carga" vuelve a pedir las cajas, vacío.
- **Dejándolo en blanco, cuadra:** "Sales con 2 cajas (ya traías 2)". Salieron 2, no 4.
- Si el chofer escribe las cajas otra vez, se cuentan doble: es lo que pasó el 18, cuando se cobró una caja que no existía.
- **Esperaba:** que la revisión diga 2 y que el paso 6 ya las traiga puestas o no las pida.
- Capturas 1049, 1050, 1051, 1053.

**2. Aviso falso de vehículo en la segunda vuelta**
- En el paso 6 dice "Nissan NP300 2021 lo trae Chofer Dos: te tocó Chevrolet Tornado 2017", y arriba "Tornado · ocupado: lo trae el administrador".
- La Nissan la traía yo, y Chofer Dos no trabajó hoy. La app no me cambió de vehículo: el cierre salió con la Nissan. Solo confunde.
- Está en el texto de la pantalla; la captura 1053 no alcanza a mostrarlo.

**3. "Iniciar reparto" se ofrece antes de tiempo**
- La otra vuelta abre en el paso 7 de 7, pero falta el odómetro, que es el paso 4. Hay que regresar tres pantallas con "Atrás". Mejor abrir en el paso que falta.

## Ya funciona
1. **Corregir y cerrar la app a la fuerza ya no borra la venta.** Era mi única venta del día ($900): toqué Corregir, cambié 2 cajas a 1 y cerré a la fuerza. Al abrir volvió completa, con el cliente visitado y el aviso "La venta que estabas corrigiendo se regresó como estaba". Lo probé una vez. Capturas 1040, 1043, 1044.
2. **Dos cierres el mismo día cuadran** (D): bodega 8 cajas, 120 kg y 21 vacías; caja $5,382.50; sin faltantes nuevos.
3. **Sueldo de dos vueltas** (D): un solo día de base y $30 de comisión. En mi celular: $230.

## Números del día
- Vuelta 1: 4 cajas y 10 kg. Vendí 2 cajas, $900. Regresaron 2 llenas, 10 kg y 2 vacías.
- Vuelta 2: 2 cajas. Vendí 1, $450, venta rápida. Regresaron 1 llena y 1 vacía.
- Real y declarado son iguales. Nissan: 90,741 a 90,756 km (15 km), 3/4, sin gasolina.

## Falta probar
Recibir mi propio cierre como encargado, "¿Seguro?" en "No llegó", corregir a medias y sin señal.
