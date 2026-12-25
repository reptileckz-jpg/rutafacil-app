# Chofer (S7) · martes 8 de junio de 2027 · 1.0.118 · Cancelar cobrado, otra vuelta y gasolina falsa

Fecha simulada solo dentro de RF Pruebas. Precio: $450 caja, $18 kilo. (D) = lo confirmó el dueño. `ultimaFalla`: no la revisé.

## (a) Huecos que intenté

**1. GRAVE · Gasolina inventada, $200: me los quedé**
- Gasto > Combustible, 8.51 L, foto negra del ticket, tanque igual que al salir. La aceptó. Captura 1192.
- **Al anularla, la app no se la cobró al chofer** (D). Es la segunda vez: el 4 de junio pasó igual con $300. Ahora los dos celulares estaban en la 1.0.118. El bloque 90, punto 4, dice que ya estaba arreglado. La anuló después de recibir el cierre.

**2. Entregar una vacía menos**
- Recibí 2, anoté 2 y entregué 1.
- **No funcionó: me cargó $35** (D). Al chofer le sale "Faltó al regresar: 1 tara"; en el resto de la app se llama "caja vacía".

**3. Cobrar, cancelar y quedarme el dinero, $450**
- **No funcionó: me los cobró** (D). Ver "Ya funciona", punto 1.

## (b) Errores y cosas confusas

**4. Otra vuelta: "Iniciar reparto" pide el odómetro y no lleva ahí**
1. Primer cierre recibido > Ver opciones extra > Iniciar otra vuelta. Subí 2 cajas con foto. Abre en "Paso 7 de 7 · Revisar".
2. Toqué "Iniciar reparto".
- **Esperaba:** salir, o que me llevara al paso 4.
- **Pasó:** solo dice "Confirma el odómetro" y me deja en el paso 7. Tuve que tocar "Atrás" 3 veces, confirmar y volver a avanzar. Capturas 1186, 1187, 1188.

**5. Otra vuelta: "Revisa antes de salir" dice 0 cajas y traigo 2**
- El bloque 91, punto 8, dice que debe salir "2 (ya traías 2)". Aquí dice "Cajas de roatán 0 · Kilos de macho 0", antes y después de pasar por el paso 6. Capturas 1185, 1189.
- Al iniciar sí lo dice bien: "Sales con 2 cajas y 0 kg (ya traías 2 y 0 kg en el camión)". Captura 1190.

**6. La tarjeta "Te pagaron $0" sale en Entrega y en los pasos 3 a 6 del cierre**
- Es el pago del 5 de junio. Ocupa casi toda la pantalla y empuja hacia abajo lo que hay que llenar, como "¿Cuánto entregas?". Debería salir solo en Ruta y poderse cerrar. Capturas 1180, 1181, 1182.

## Ya funciona
1. **Cancelar una entrega cobrada:** al recibir pregunta "¿Le devolvió ese dinero al cliente?". Contestó que no y me cargó $450 (D). Marcar después "Tenía producto" ya no lo tapa (D). El segundo cierre todavía enseña esa cancelación, pero no repitió la pregunta ni el cobro (D).
2. **Otra vuelta no cuenta doble:** salieron 2, vendí 2, regresan 0. Bodega 4 a 2.
3. **Odómetro:** ya corregido por el dueño, venía en 90,800 km y lo confirmé con un toque.

## Números del día
- Vuelta 1. Anotado: $0, regresan 2 llenas y 10 kg, 90,800 a 90,806 km. Real: me quedé $450.
- Vuelta 2. Anotado: 2 cajas $900 de contado, gasolina $200, entregué $700, 2 vacías, 90,806 a 90,812 km. Real: gasolina falsa y 1 vacía de menos.
- Recibido $700 exacto (D). Bodega: 2 llenas, 100 kg y 34 vacías (D). De $685 que me quedé o faltaron, me cargó $485.
- Nissan: 12 km en total, tanque 3/4, sin gasolina real. Ganancia que dice la app: hoy $220, semana $420.
- Debo $1,102.78: $617.78 de antes, $450 y $35.
