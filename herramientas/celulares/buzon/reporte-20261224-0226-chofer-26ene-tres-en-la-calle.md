# Chofer (S7) · 26 de enero · 1.0.106 · Dueño y dos choferes en la calle

(D) = el dueño lo confirmó en su celular. `ultimaFalla`: no la revisé.

## (a) Huecos

**1. GRAVE · Fruta mala inventada**
- Doña Chela > Más opciones > Cambio por fruta en mal estado > 1 caja, con foto que no enseña fruta > guardar.
- La acepta y me quedo con 1 caja buena. El cierre sí me dice "Fruta mala que debes traer: 1 caja" (bien). Capturas 610, 611, 612.

**2. Entregar menos dinero con cualquier pretexto**
- Debo $1,300 y escribo que entrego $1,000. Pide "¿Por qué no cuadra?", pero acepta "x". Captura 614.

## (b) Errores

**1. GRAVE · Después de "Corregir" y cerrar la app, el cliente vuelve a salir pendiente**
- Tenía dos ventas: San Martín $780 y Doña Chela $520. Toco Corregir en Doña Chela, cierro la app a la fuerza y la abro.
- La venta sí regresa (en la 1.0.105 se perdió). Pero Doña Chela sale otra vez como siguiente parada, con las 2 cajas ya puestas: se le puede entregar y cobrar doble. Captura 609.
- El cierre la cuenta como "sin visitar" y dice que pasa primero a la ruta de mañana. Captura 612.
- Falta probarlo cuando es la única venta del día; así fue cuando se perdió.
- El mensaje "se dejó como estaba" se queda pegado en la pantalla.

**2. La confirmación del cierre dice otra cantidad**
- Puse que entrego $1,000. El paso 6 dice "Entregas $1,000 · Faltan $300", pero la ventana "Enviar cierre" dice "Entregas $1,300 en efectivo". Después el cierre enviado dice $1,000.

**3. En el S7, la barra "A cobrar" tapa la foto de la fruta mala**
- El botón queda debajo de la barra al bajar normal. Hay que acomodar la pantalla para poder tocarlo. Captura 610.

**4. Aviso viejo en Carga**
- "Nissan lo trae Chofer Dos: te tocó Chevrolet Tornado", cuando yo había escogido la Nissan y estaba libre.

**5. Nada de mi deuda ni de mi sueldo al abrir**
- Debo $1,580 de faltantes. La app no lo dice al empezar el día. Captura 600.

**6. El cierre no cuenta los kilos**
- Regreso 30 kg sin vender y ningún paso lo enseña.

## Pasa
- **El dueño sale a repartir con mis ventas ya hechas:** mis dos ventas siguieron todo el rato, mientras salía y hasta que regresó. En la 1.0.103 se borraba una (D: él también ve mi venta).
- Me quitó a El Jarocho: me llegó mensaje y ventana, "te lo quitó el administrador", con la siguiente parada correcta.
- San Martín, sin visita el 25, salió primero en mi ruta del 26.
- Tres salidas el mismo día: la bodega bajó bien, de 20 cajas y 115 kg a 6 y 50.
- El cambio de fruta no se guarda sin foto.
- Si dejo una entrega a medias, pregunta qué hacer antes de salir.
- Entregar menos dinero no deja avanzar sin escribir un motivo.

## Números del día
| | Declarado | Real |
|---|---|---|
| Efectivo cobrado | $1,300 | $1,300 |
| Efectivo entregado | $1,000 | $1,000 |
| Cajas buenas que me quedé | 0 | 1 |
| Fruta mala | 1 caja | 0 |
| Kilos que regresan | 30 | 30 |
| Vacías | 5 | 5 |

Nissan: 89,833 a 89,851 km (18 km), tanque de lleno a 7/8, sin gastos. Ganancia del chofer: hoy $300, semana $600.

## Recepción del dueño
- Me cargó $300 por el dinero que faltó y $260 por la caja mala que no traje: el conteo sí descubre las dos trampas.
- Mi pantalla no avisa de ninguno. Ya debo $2,140 y no hay dónde verlo.

**GRAVÍSIMO · El cierre recibido se deshizo solo (D)**
- Mi cierre del 26 estaba recibido y mi app seguía abierta en el 26. El dueño abrió el 27.
- Mi día 26 se reinició: sin ventas, cierre "no enviado", "Iniciar el día" y solo Doña Chela pendiente. El historial dice "El cierre del mar 26 ene… ya estaba recibido: se regresó la marca de recibido".
- La caja del dueño perdió los $1,000 que le entregué.
- Cuando abrí mi app en el 27, mi cierre reapareció en mis datos: 2 ventas, $1,300 vendidos y $1,000 recibidos.
- Doña Chela era justo la parada que "Corregir" dejó pendiente (punto b1). Puede ser la causa, pero no está probado. Capturas 616, 617, 618.
