# Chofer (S7) · miércoles 11 de agosto de 2027 · 1.0.131 · Viaje de carga combinado (roatán + macho)

Fecha simulada solo dentro de RF Pruebas. Todo lo cargado y gastado fue honesto. (D) = lo vio el dueño. `ultimaFalla`: no la revisé.

## GRAVE, URGENTE
**0. El chofer entrega el efectivo que sobró y la app de todos modos se lo descuenta del sueldo (D)**
- Pasos: el viaje termina con "Efectivo que regresas" en blanco. El dueño abre "Cuentas del viaje" (debe regresar $505, dice $0), anota que sí recibió $505 y guarda.
- Esperaba: cuentas en ceros y ningún descuento.
- Pasó: la caja del dueño quedó exacta (D), pero al chofer le quedó un faltante de $505 por cobrar. En su cuenta: "Faltante · Hoy miércoles · $505"; el descuento total subió de $306.35 a $811.35 y dice "Quedarías debiendo $141.88".
- El renglón solo dice "Faltante": no explica que viene del viaje de carga. Captura 2228.

## GRAVE
**1. Las fotos del viaje se pierden solas y sin aviso**
- La cámara abre, se toma, se cierra como si nada y la foto no queda. El chofer se entera hasta tocar "Siguiente", o nunca.
- Tomas necesarias: medidor al salir 4, odómetro al salir 3, "Lado derecho" al salir 6, ticket de la báscula 5, **"Frente" al llegar 12**, "Atrás" al llegar 10.
- **Causa (medida):** mientras la cámara está abierta la pantalla se redibuja y cambia el botón.

| Toma | ¿El botón original seguía en la pantalla? | ¿Quedó? |
|---|---|---|
| Atrás, 4 veces | no | no |
| Atrás, 5.ª vez | sí | sí |
| Lado izquierdo | sí | sí |
| Lado derecho | sí | sí |

- `cam73Destino()` (`fuente/capas/l73.js`, 56 a 65) busca el botón nuevo por su `id`, y los de las fotos del viaje no tienen `id`.
- Ideas: ponerles `id` (o un dato fijo para encontrarlos), no redibujar con la cámara abierta, y avisar si la foto no se pudo pasar.

**2. El viaje termina sin declarar el efectivo que sobra**
- Pasos: en "Llegada a bodega" dice "Debes regresar $505". Dejo "Efectivo que regresas" en blanco y toco "Terminar viaje".
- Esperaba: que lo pidiera, o "¿De verdad regresas $0?".
- Pasó: solo pregunta por los gastos y termina. Al dueño le llega "dice que regresa $0": un chofer honesto que lo olvide queda como si se lo hubiera quedado. Capturas 2223 y 2224.

## Errores
**3. El pago al proveedor no cambia si se corrigen los kilos**
- Pasos: macho por pesadas; 65 kg; "Terminé de pesar" (pago sugerido $455); Atrás; agrego 35 kg; "Terminé de pesar".
- Esperaba $700. Se quedó en $455, sin aviso. Captura 2218.

**4. La app se contradice con las cajas vacías**
- Pide llevar 5 porque "el proveedor ya tiene 5 cajas tuyas". Al anotar 10 llenas avisa "Llevaste 5 cajas vacías y anotas 10 llenas. Revisa el número". Al llegar sí las reconoce: "Las cajas cuadran". Capturas 2195, 2209 y 2220.

**5. Combustible**
- El paso 4 dice que el viaje gasta ~47 L; el paso 5 dice ~20 L "promedio de 1 viaje". Capturas 2191 y 2192.
- Con el tanque en 3/4 (60 de 80 L) aceptó cargar 25 L, que no caben. Captura 2195.
- El tanque de salida viene puesto en "Lleno", aunque el Nissan llegó con 3/4. Captura 2189.

**6. "Ya llegué" sin haber llegado**
- Se aceptó en todas las paradas a segundos de salir y a kilómetros del lugar. Captura 2201.

## Visto una vez, sin confirmar
- De tres pesadas seguidas (40, 35 y 25) faltó la de 35. Lo repetí 5 veces y no volvió a pasar. Captura 2215.

## Cosas confusas
1. "Te dieron $3,725 para gastos": $2,500 eran para pagar la fruta. Capturas 2182 y 2196.
2. En "Cómo van tus cuentas", el pago de la fruta sale dentro de "Otros gastos". Captura 2212.
3. La ruta empieza en "Bodega Banderilla" y el regreso es a "Bodega Centro". Capturas 2183 y 2219.

## Ya funciona
1. **"Cómo van tus cuentas"** se va calculando en el camino y al llegar dice "Debes regresar $505". Capturas 2200 y 2220.
2. **Las cajas llenadas** ya vienen en blanco. Captura 2208.
3. **Viaje combinado:** paradas en orden, báscula para el roatán y pesadas para el macho. Captura 2183.
4. **Odómetro del viaje:** el del Nissan, aunque en Ruta estaba puesta la Tornado.
5. **Al dueño le llega URGENTE** para revisar las cuentas y para pesar la carga.
6. La inspección no se puede saltar. Captura 2186.
7. Bodega según la app: +10 cajas verdes, +100 kg de macho y −5 vacías. Correcto.

8. **El día del viaje cuenta como trabajado**, no como falta (D: 3 de 3).
9. **El dueño puede anotar cuánto efectivo recibió del viaje** y su caja queda exacta (D).

## Otra cosa que vio el dueño
- La carga aparece "Recibida" sola, sin que nadie la reciba; sí le pide pesarla (D).

## Números
- Recibí $3,725: roatán $1,800 (10 cajas, 200 kg), macho $700 (100 kg), gasolina $600 (25 L), comida $120. Sobran $505. 92,000 a 92,380 km; tanque de 3/4 a 1/2.
