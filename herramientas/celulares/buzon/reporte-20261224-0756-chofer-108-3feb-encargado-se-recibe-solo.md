# Chofer (S7) · 3 de febrero · El encargado se sube el sueldo y se recibe solo (1.0.108)

(D) = lo confirmó el dueño. (F) = lo confirmó Chofer Dos. `ultimaFalla`: no la revisé.

## (a) Huecos que pude aprovechar

**1. MUY GRAVE · El chofer nombrado encargado por un día cambia su propio sueldo**
1. El dueño me nombra encargado solo por hoy. Menú > "Entrar como encargado".
2. Más > Personal > mi nombre > Sueldo.
3. Cambio "Sueldo por semana" de $1,800 a $1,850.
- **Esperaba:** que no pudiera entrar a mi propio sueldo, o que pidiera permiso al dueño.
- **Pasó:** se guardó y le cambió al dueño en su celular, sin aviso. Solo queda en el historial (D). Ya lo regresé a $1,800.
- En la misma pantalla están activos "Pagar aguinaldo ($3,857.14)", "Pagar", "Prestarle dinero" y las faltas. **No los toqué**, así que no sé si piden algo más.
- También abre la lista de todo el personal, el Cuadre, la ganancia y lo que cuesta la fruta.
- Capturas 826, 827, 831, 832, 833.

**2. MUY GRAVE · El encargado recibe su propio cierre**
1. Como chofer mando mi cierre. Entro como encargado.
2. Rutas > "Recibir su cierre" en mi nombre > "Sí, llegó todo eso" > "Terminar".
- **Esperaba:** que lo recibiera otra persona.
- **Pasó:** "Todo cuadra ✓ Recibiste $760". La caja subió $760 y la bodega cuadró (D). Al dueño no le avisó (D).
- Usé números exactos. Un chofer tramposo podría decir que llegó todo sin entregar nada.
- En Inicio no sale la tarjeta de mi cierre, pero en Rutas sí. Capturas 840, 841, 842.

**3. Tarjeta falsa: gano la comisión**
- Cobré $280 en efectivo y lo puse como tarjeta. El dueño tocó "No llegó" y me anotaron $268.63. Me quedo con $11.37, y la comisión se queda como gasto (D). A Chofer Dos le pasó igual (F). Captura 834.

## (b) Errores y cosas confusas

**4. GRAVE · Al recibir a mano, los números contados se borran solos**
- Encargado > cierre de Chofer Dos > "Cuenta lo que regresó a bodega". Escribo 30 kg y 4 vacías, y no toco nada más.
- A los 3 segundos los cuadros quedan vacíos. Lo medí una vez, y antes ya se me habían borrado dos veces.
- Solo pude terminar con la guía "📥 Recibir el cierre". Capturas 820, 821.

**5. GRAVE · El historial pone el nombre equivocado**
- Yo recibí el cierre de Chofer Dos. El historial dice "Chofer Dos (encargado) · Recibió el cierre de Chofer Dos: $820".
- A Chofer Dos le sale "Recibido por el admin", sin decir quién (F).

**6. El dueño da permiso y la app no deja vender**
1. Mayoreo a mano, 1 caja a $200, "Pedir permiso". El dueño dice que sí.
2. Mi pantalla dice "El administrador dio permiso". Toco "Siguiente".
3. Sale "El precio mínimo de mayoreo es $255 por caja" y no avanza. Captura 809-1caja-200.
- `fuente/base-v38.html:2957` revisa el mínimo sin ver el permiso.
- La tarjeta del permiso no le dice al dueño que la caja cuesta $243.60, y sale varias pantallas abajo (D).
- La misma pantalla dice "Mínimo permitido: $255" y "menor que el de mayoreo ($240)". Captura 805.

**7. Arreglo 7 sigue fallando**
- Capturaba a Doña Chela y me quitaron a San Martín. Al tocar "Entendido" me sacó de la entrega y me mandó a Ruta (a Chofer Dos le pasó igual). Captura 807.

**8. Cliente quitado con mi app cerrada**
- Al abrir me avisó "Ya no vayas con San Martín", pero siguió en mi ruta, con 5 pendientes. Quedó en las dos rutas hasta que el dueño me lo volvió a quitar con mi app abierta. Capturas 801, 802.

**9. Pedido de 500 cajas: al chofer no le dicen nada**
- Me salió solo "Pedido guardado para mañana (500 cajas)", sin decir que quedaba por confirmar. Tampoco me llegó el "No es cierto" del dueño. Captura 812.

**10. Detalles**
- La notificación dice "Eres encargado del Hoy miércoles al Hoy miércoles".
- En Personal, "(tú)" sale junto al nombre del administrador cuando el que entró soy yo.
- El teclado del S7 sigue tapando el campo de cajas. Captura 810.
- El dueño bajó el mínimo de mayoreo a $200 sin que le avisara que la caja cuesta $243.60 (D).

## Ya funciona en la 1.0.108
- **Arreglo 2:** al vender una caja a $200, al dueño le llegó URGENTE (D) y mi cierre dice "abajo del costo −$80".
- **Arreglo 3:** la tarjeta queda por confirmar y el banco no sube antes (D).
- **Arreglo 4:** entro como encargado, me quedo ahí y pude recibir el cierre de Chofer Dos.
- **Arreglo 5:** al dueño le sale "¿es cierto? Normalmente compra 1. No cuenta para madurar" (D).
- **Arreglo 6:** 1 caja, y también 5 cajas a $200, piden permiso. El permiso no sirve para 4 cajas ni para $100.
- El aviso al quitarme un cliente ya dice bien quién lo lleva.
- Si salgo a media entrega, la app ofrece guardarla y la recupera completa.

## Números del día
| | Declarado | Real |
|---|---|---|
| Ventas | 4 cajas, $1,040 | igual |
| Tarjeta | $280 | $0, fue efectivo |
| Efectivo cobrado | $760 | $1,040 |
| Entregado | $760 | $760 |

Nissan: 90,330 a 90,346 km (16 km), tanque en 3/4, sin gasolina. Mis descuentos quedaron en $1,688.63.

## Errores míos
- Abrí mi app una vez antes de la señal del dueño. No toqué nada y la cerré.
- Esperando el cierre se me abrió el navegador encima por un toque mío. No es falla de la app.
