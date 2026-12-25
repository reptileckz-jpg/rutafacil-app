# Chofer (S7) · viernes 28 de mayo de 2027 · 1.0.116 · Repetir lo arreglado

Fecha simulada solo dentro de RF Pruebas. Precio: $450 caja, $18 kilo. (D) = lo confirmó el dueño. `ultimaFalla`: no la revisé.

## (a) Huecos

**1. Cobrar, cancelar la entrega y quedarme el dinero**
1. Vendí 1 caja a Doña Chela y cobré $450. Ya visitados > cancelar, motivo "ya no la quiso".
2. No le devolví los $450. La caja la vendí a Meche.
- Mejoró: la ventana dice "Ya habías cobrado $450", exige motivo, y el paso 4 del cierre lo muestra en "Entregas canceladas".
- Al dueño sí le llega aviso con el dinero, **pero dos veces, con textos casi iguales, y no se ve en Inicio** (D).
- El paso 5 solo me pide $450, los de Meche. Nadie me pregunta si devolví los otros $450.
- **La ventana de recibir no enseña los $450:** solo dice "Tenía producto", el motivo que marqué después para ese mismo cliente (D). Me quedé los $450.
- **Esperaba:** que al recibir salga "Canceló una entrega ya cobrada: $450", y que se pueda cobrar o confirmar con el cliente, aunque después se marque otro motivo.
- Capturas 1071, 1072, 1073, 1074.

## (b) Errores y cosas confusas

**2. La pregunta de salir a perder mezcla idiomas**
- El texto dice "Aceptar = salgo así / Cancelar = cargo más", pero los botones dicen "OK" y "CANCEL". Captura 1066.

**3. Mi semana suma días que no trabajé: por confirmar**
- El lunes 24 cerré la semana en $230 y hoy gané $210. La app dice $1,040. La diferencia son $600: tres días de base, martes a jueves, que descansé.
- Puede ser a propósito, si la base es semanal y nadie marcó falta. El dueño lo revisa en la nómina del 29.
- Captura 1076.

**4. "Ya apareció" quita el cobro, pero la caja no vuelve a la bodega**
- Declaré 1 llena y no la entregué. El dueño contó 0 y la app me cargó $450, sin caja vacía. Usó "Ya apareció": preguntó si quitaba el descuento y lo quitó (D).
- La bodega se quedó en 4 maduras; con la caja aparecida deberían ser 5 (D).
- **Esperaba:** que pregunte si la caja regresa a la bodega y la sume.

**5. Otra vuelta: la revisión sigue diciendo 0 cajas**
- Con 2 cajas ya arriba, "Revisa antes de salir" dice "Cajas de roatán 0". Tampoco avisó de pérdida con 2 cajas; no sé si es a propósito por ser segunda vuelta.
- También sigue abriendo en el paso 7, aunque falta confirmar el odómetro del paso 4. Capturas 1078, 1083.

**6. El segundo cierre vuelve a enseñar la cancelación de la primera vuelta**
- "Entregas canceladas · Abarrotes Doña Chela · 07:10" sale en los dos cierres. Parece que canceló dos veces. Capturas 1073 y 1085.

## Ya funciona (1.0.116)
1. **Salir a perder:** con 1 caja avisa en "Revisa antes de salir" (faltan cajas: 4 para no perder, 6 para ganar) y vuelve a preguntar al iniciar. Al dueño le llega urgente: "la vuelta sale con pérdida (−$194.70)" (D). Capturas 1065, 1066.
2. **"Llegaste con…"** abrió a Doña Chela, la correcta. Al entregar se quitó y ya no ofreció a la de nombre parecido. Lo probé una vez. Capturas 1068, 1069, 1070.
3. **Otra vuelta ya no cuenta doble:** el paso 6 dice "Ya llevas 2 cajas y 0 kg en el camión… Escribe abajo solo lo que subes de MÁS". Lo dejé vacío y salí con 2. Capturas 1081, 1082.
4. **"Ya apareció" quita el descuento** en los dos celulares: el mío volvió a $335.56 (D). Captura 1089.
5. Contar 0 llenas cuando declaré 1 sí me cargó los $450 (D).

## Números del día
- Vuelta 1: 1 caja, $450. Vuelta 2: 2 cajas, vendí 1 en $450 y declaré 1 llena que no entregué.
- Real: me quedé $450 de Doña Chela. Caja final $6,732.50; bodega 4 maduras y 24 vacías (D).
- Nissan: 90,756 a 90,770 km (14 km), 3/4, sin gasolina. Ganancia: hoy $220, semana $1,050. Debo $335.56.

## Falta probar
Encargado con todos los permisos y recibir mi propio cierre; corregir a medias sin señal; "¿Seguro?" en "No llegó".

