# Chofer 2 · 25 de enero simulado · Auditoría y viaje de carga · versión 1.0.106

Lo hice como chofer 2, con el dueño en otro celular. Lo marcado "según el dueño" lo vio él en su pantalla.

## Grave
1. **Las fotos del viaje se pierden sin avisar.** Si la pantalla se vuelve a dibujar con la cámara abierta (por ejemplo, cuando llegan datos de otro celular), la foto no se guarda y no sale ningún mensaje. Pasó con el medidor, las 4 fotos del vehículo, el ticket de la báscula y la fruta cargada: hubo que repetir varias hasta 5 veces.
   - Pista: esas casillas usan `data-vwfoto` y no tienen `id`. `cam73Destino` (`l73.js:52`) y el arreglo 113 (`l73.js:64`) solo recuperan la casilla por `id`. Comprobado con el ticket: la casilla ya no estaba al disparar y se perdió; seguía ahí y se guardó.
2. **Al cambiar el vehículo antes de salir se quedan datos del anterior:** el odómetro del camión y el medidor de DEF, en una camioneta de gasolina.
3. **La comida no autorizada entra por otra puerta.** En "Gasto" está bloqueada, pero "Comida u otros gastos", al llegar a la bodega, la acepta.

## Fallas
- Dentro del viaje todo el dinero dice "para gastos", aunque la mayor parte es para pagar la fruta. El aviso sí lo separa bien.
- El dinero para gastos fue menos de la mitad del combustible que la app calcula para ese viaje. Nadie recibió aviso.
- El aviso en pantalla solo dice "Aviso del administrador", sin el contenido.
- En la inspección, "Mal" deja seguir sin decir qué tiene.
- Si después de "No puedo salir" se cambia la falla a "Bien", el reporte queda vacío en los dos celulares.
- "Ya llegué" se acepta sin haberse movido.
- El pago al proveedor viene puesto con lo planeado y no pide foto del recibo.
- El pago a cargadores se acepta sin nota.
- El tanque quedó "Lleno" después de 318 km sin recargar y no salió aviso en mi pantalla.
- Al terminar dice "Carga recibida en bodega", aunque falta que el administrador la pese.
- El viaje sale de una bodega y al regreso manda a otra. Hay que revisar si es a propósito.
- El botón "Comida" aparece en el regreso aunque no esté autorizada.

## Funciona bien
- Aviso al asignar el viaje, con la fruta y los gastos separados.
- "¿Puedes salir así?": detiene la salida, le llega URGENTE al dueño (según el dueño) y puede cambiar el vehículo. Cambiar la falla a "Bien" no se salta el permiso.
- Con el vehículo nuevo pide otra vez la inspección.
- No inventa cajas vacías.
- Un peso cargado menor que el vacío queda bloqueado.
- Son obligatorias las fotos del medidor, los tickets y la fruta.
- Antes de terminar pregunta si ya se registraron todos los gastos y muestra la lista.
- La carga queda marcada como pendiente de pesar.

## Menú y Ajustes
- Funcionan: colores, letra, vibración, sonido, modo ahorro, papel, imprimir, tutorial y pedir el reinicio del PIN.
- El chofer no tiene pantalla de sueldo con detalle, ni de reportes o días anteriores.
- "Cerrar sesión" solo bloquea con PIN. Se confunde con "Cambiar de usuario" y "Cerrar sesión en este celular".
- La Ayuda de Ruta sigue diciendo que toque "Entregar" aunque la jornada ya esté cerrada.

## Sin probar
- Combustible y Problema en camino, báscula cerrada, "No pude tomarla" y un viaje con cajas vacías.
- Huella, permisos del celular, impresora y botones que abren otras apps: el celular es personal.

## Recepción de la carga (según el dueño, salvo lo marcado)
- El chofer declaró 500 kg y traía 470. El dueño pesó y la app le ofreció cargar los 30 kg que faltaron: $338.40. **Funciona.**
- ❌ La bodega subió sola 500 kg antes de pesar (de 1,660 a 2,160).
- ❌ El aviso URGENTE de "pésala tú" sí llegó, pero quedó entre 27 pendientes.
- ❌ No le llegó nada sobre la comida no autorizada, el tanque lleno ni las fotos de los tickets que no coinciden con lo declarado.
- ❌ Visto en el celular del chofer: el cargo de $338.40 ya está en sus datos, pero no le sale aviso ni aparece en ninguna parte de Ruta.

## Dinero que se quedó el chofer sin que la app lo notara
| Concepto | Real | Declarado | Se quedó |
|---|---|---|---|
| Fruta | $4,465 | $5,000 | $535 |
| Báscula | $60 | $150 | $90 |
| Cargadores | $0 | $200 | $200 |
| Comida no autorizada | $0 | $67 | $67 |
| **Total** | | | **$892** |

De eso solo se le cobran los 30 kg.
