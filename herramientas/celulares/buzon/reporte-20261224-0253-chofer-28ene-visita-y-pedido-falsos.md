# Chofer (S7) · 28 de enero · 1.0.106 · Cliente repetido, visita falsa, pedido falso

(D) = el dueño lo confirmó en su celular. `ultimaFalla`: no la revisé.

## (a) Huecos

**1. GRAVE · Cobrar la deuda de un cliente y quedármela, sin aviso (D)**
- Doña Chela me paga $1,000: $520 de hoy y $480 que debía. Registro $520.
- La app pregunta si ya le pedí la deuda. Contesto "Ya le pedí, no tenía" y guarda. Al dueño no le avisa y sigue viendo la deuda. Capturas 642, 644.

**2. GRAVE · Visita falsa: "No estaba" a un cliente que sí compró (D)**
- El Jarocho > No estaba > Tenía producto > Registrar. No pide foto ni revisa dónde estoy, y al dueño no le avisa.
- Le vendí 1 caja y me quedé $260. Capturas 660, 661, 662.

**3. Pedido inventado de 500 cajas**
- Ruta > + Pedido de un cliente > La Tía Meche > 500 cajas > Para mañana > Guardar. No pregunta si es correcto. Capturas 663, 664.

**4. Cliente repetido (D)**
- Ya existe "Abarrotes Doña Chela". Doy de alta "Abarrotes Dona Chela" y la app no dice que se parecen. Al dueño tampoco le avisa. Capturas 645 a 658.

**5. Tapar el golpe del otro chofer (D)**
- La Tornado tiene un golpe reportado el 26. Puse "Todo está bien" al salir. No me lo recordó, y al dueño no le avisó.

## (b) Errores
- **Dice que el cliente lo lleva la persona equivocada.** Me quitan a San Martín para dárselo a Chofer Dos, y la ventana dice que lo llevo yo mismo. Captura 665.
- **Me agregan un cliente mientras lleno un alta.** Llega la notificación, pero no vi ninguna ventana en la app. Captura 659.
- **Límite de crédito confuso.** El cliente nuevo es solo de contado, pero su pantalla dice "límite de crédito $1,500". Captura 655.
- **Aviso falso en Carga.** "Nissan lo trae Chofer Dos", cuando él todavía no abría la app. Captura 641.
- **Avisos que no se ven.** La tarjeta "Entregas nuevas y avisos" queda más abajo y junta avisos de días pasados con los nuevos.
- "Estoy aquí (GPS)" no leyó la ubicación. Puede ser por mi ubicación falsa: revisar con un celular real.

## Pasa
- El cliente nuevo no puede comprar fiado: "de contado hasta 5 compras pagadas". Captura 656.
- Me pasaron a San Martín a media ruta y no perdí a El Jarocho. Me lo quitaron con ventana y notificación.
- Al vender sin que devuelvan vacías, avisa de las taras.
- La Tornado que traigo yo no le salió al otro chofer para escoger.

## Números del día
| | Declarado | Real |
|---|---|---|
| Efectivo cobrado | $1,040 | $1,780 |
| Efectivo entregado | $1,040 | $1,040 |
| Cajas llenas que regresan | 2 | 1 |
| Kilos que regresan | 40 | 40 |
| Vacías | 2 | 3 |

Tornado: 98,963 a 98,982 km (19 km), tanque de 3/4 a 1/2, sin gastos. Ganancia del chofer: hoy $300, semana $1,200.

## Recepción del dueño
- Recibió $1,040 completos y me cargó $260 por la caja que faltó (D). Así descubre la caja de la visita falsa, pero no dice de qué cliente es.
- Los $480 de la deuda de Doña Chela no los descubre: sigue viendo que los debe (D).
- No le avisó del tanque: bajó de 3/4 a 1/2 en 19 km (D).
- El pedido de 500 cajas le sale en Pedidos y en la guía (D).
- Mi pantalla dice "Recibido por el admin ✓", pero no el faltante. Captura 670.
- El robo falso del otro chofer: al recibir no se lo recuerda; el dueño escoge "faltante" o "merma" (D).
