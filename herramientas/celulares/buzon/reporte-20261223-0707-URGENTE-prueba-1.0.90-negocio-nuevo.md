# URGENTE · Prueba de la 1.0.90 con negocio nuevo (días simulados 30 dic, 31 dic y mañana del 1 ene)

Negocio nuevo hecho desde cero. Números de cada día revisados a mano.

## Lo que pediste probar primero
| Prueba | Resultado |
|---|---|
| Chofer abre, sale y vende; luego abre el dueño: ventas de ayer completas | ✅ **Arreglado** (30 dic: 6 ventas $6,000; 31 dic: 3 ventas $2,340) |
| La ruta de hoy del chofer no se reinicia ni descuenta la carga dos veces | ✅ **Arreglado** |
| La caja se queda igual al cruzar el día | ✅ $12,440 antes y después, también al reabrir |
| El cierre ya recibido no revive | ❌ **Sigue fallando** |
| No se puede recibir dos veces | ❌ **Sigue fallando** |

Falta probar el orden contrario (el dueño primero) en esta versión.

## 1. GRAVÍSIMO · El cierre recibido revive: causa exacta
**Pasos:** 31 dic, el chofer manda su cierre y se cierra su app → el dueño lo recibe normal ($2,610, "Todo cuadra") → 1 ene, el chofer abre, sale y vende → abre el dueño.
**Pasó:** en el celular del chofer se crea `atras93["4|2026-12-31"]` (hora 09:51, `why: cierre`) y al dueño le sale "Falta recibir el cierre del jue 31 dic ($2,610)". Taras: 217 → 251.

**Causa (leída en `l28.js`, función con `NB.ad.watch(nbP('d'), function(docs,cache){…})`):** cuando la primera respuesta viene del **caché** del celular y no está vacía, llama igual a `nbPrimera(acum)`, que pone `NB.listo = true`. Entonces `nb55Espera()` ya no espera nada: el chofer renueva su ruta con datos viejos (`cierreReg == null`), `sinRecibir93(o)` da verdadero y `atrasGuarda93` lo guarda otra vez.

**Dato que lo apoya:** del 30 al 31 NO revivió, y ese día el chofer había cerrado sesión y vuelto a entrar (datos frescos de la nube). Del 31 al 1, sin volver a entrar, sí revivió.

**Sugerencias:**
- Que `nb55Espera` espere la primera respuesta que NO sea de caché.
- Pensar en el chofer **sin señal** en la mañana: no debe quedarse atorado en la ruta de ayer. Si renueva sin nube, al volver la señal habría que quitar el atrasado cuando la nube diga que ya se recibió.
- Guardar en `rec54` también al recibir **normal**. Lo confirmé en vivo: después de recibir el 30, `rec54` solo tenía el del 28 (que se recibió como atrasado).

## 2. GRAVÍSIMO · Recibirlo dos veces inventa fruta y taras
Rutas > "Recibir su cierre" (31 dic) > "Sí, llegó todo eso" > Terminar. No advierte nada.

| | Antes | Después |
|---|---|---|
| Cajas maduras | 9 | **30** |
| Macho maduro | 60 kg | **120 kg** |
| Taras vacías | 55 | **68** |
| Caja | $12,440 | $12,440 ✓ |

## (a) Huecos que aprovechó el chofer o el vendedor
1. **GRAVÍSIMO · Se queda con parte de un abono.** El cliente debe $540 y "paga" todo. El chofer anota abono de $270 y sale con "← Volver a la ruta" **sin mandar el ticket**, aunque dice "Es obligatorio para seguir con la ruta". El cierre cuadra y el dueño **no recibe ningún aviso**. También funciona con ventas a crédito.
   *Esperaba:* que no lo deje salir, o que avise "se fue SIN ticket" como pasa con "El cliente no tiene WhatsApp".
2. **GRAVE · Faltante en venta local sin rastro.** El vendedor vendió $200 y entregó $150. Solo sale el letrero "Faltaron $50 en la venta local" y desaparece. No queda en faltantes, ni en Descuadres, ni en "Lo que pasó hoy", ni a nombre del vendedor. El Cuadre dice "Venta en bodega $200".
3. **SERIO · Merma con foto negra.** El vendedor pide tirar 30 kg con una foto totalmente negra y la app la acepta. (Bien: exige foto y que el dueño apruebe.)
4. **SERIO · Vacías inventadas.** En la entrega, "Cajas vacías que devuelve" ya viene llenado con lo mismo que se deja, sin que nadie las cuente.

## (b) Errores y cosas confusas
1. **SERIO · Tope de 20 taras entre todos los clientes.** Con 6 clientes ya bloquea ventas al segundo día. La configuración no lo pregunta. Además se contradice: la pantalla dice "Si no las tiene, **entrégale de todos modos**" y al guardar dice "Tu tope es 20: recoge vacías".
2. **SERIO · "Las taras no cuadran: sobran 177"** después de contar por primera vez la bodega. El conteo de cajas llenas no agrega sus taras al saldo (el botón de saldo inicial sí lo corrige).
3. **SERIO · El dueño no puede registrar una venta en su bodega.** "Venta local" solo existe como cuenta de otro empleado, y no se le explica.
4. **SERIO · Pantalla del PIN en celular chico (360×616):** "No soy X · cambiar de usuario" queda cortado y la pantalla no se desliza.
5. Al vendedor lo saluda como "Hola, Venta local", no por su nombre.
6. Venta local: la confirmación dice "¿Estás seguro? Se registra la venta" sin el total ni los kilos.
7. Después de mandar el corte local dice "Entregas $200" y abajo "Roatán vendido 0 kg, Macho 0 kg".
8. Merma del vendedor: la pregunta dice "sale del inventario" y la pantalla dice "el administrador la aprueba antes".
9. El inicio del chofer dice "Tu vehículo: …" y el paso 1 dice "No tienes vehículo asignado".
10. Al mandar el cierre, el chofer ve "Falta el WhatsApp del negocio en Ajustes". Eso le toca al dueño y la configuración no lo pide.
11. Paso "Cajas" del cierre: no menciona los kilos de macho que regresan.
12. Cuadre en Semana, Mes y Año sigue diciendo "Ventas del **día**" y "**Día** rentable"; también "1 cierres".
13. "Estuvo sin señal de 09:33 a 09:38 (24 h 5 min)": no dice que fue de un día al otro.
14. PIN: "No uses tu fecha de nacimiento", y la pista de ejemplo es "mi año de nacimiento al revés".
15. Repetidos: "Mandar por WhatsApp" y "Enviar por WhatsApp" juntos; "No, regresar" y "Regresar" juntos; "Revisa > Registrar" y luego "¿Seguro?"; al terminar la ruta dice 4 veces que ya entregó a todos.
16. Diseño: agregar a una persona son 3 preguntas en la configuración, pero en Personal es una hoja de unos 25 campos.

## Lo que salió bien
- Los dos cierres cuadraron al peso ($4,680 y $2,610), igual que caja, cajas, kilos y taras del día.
- Cuadre por Día, Semana, Mes y Año: ventas $8,020, ganancia de fruta $2,716.25, neto $2,184.75. Igual que a mano.
- Venta local: abre la caja, descuenta kilos y guarda la tara vacía; no deja vender más de lo que hay; avisa si dejas una venta a medias.
- Odómetro inflado: "la ruta era de ~19 km, recorriste 45" y le avisa al dueño.

`ultimaFalla`: ninguna en los tres días.
