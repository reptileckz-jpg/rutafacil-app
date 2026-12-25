# Chofer (S7) · jueves 15 de julio de 2027 · 1.0.124 · Cliente "Cerrado" que no pasó a mañana, y por qué la vuelta 2 no avisa

Fecha simulada solo dentro de RF Pruebas. Precio: $450 caja. Día honesto, con señal. (D) = lo vio el dueño. `ultimaFalla`: no la revisé.

## Resultado
- El dueño recibió el cierre exacto: $1,550 y bodega 8 llenas, 30 kg y 95 vacías (D).
- **Meche no le salió con ningún chofer el 15** (D). Nadie la visitó.

## Errores

**1. Un cliente que quedó "Cerrado" se pierde del día siguiente**
1. Miércoles 14: Meche estaba en mi ruta. Registré "No se pudo entregar" > "Cerrado".
2. La app dijo "Pasa a tu ruta de mañana", y en el paso 4 del cierre: "Quedaron 1 cliente sin visitar… Al enviar el cierre se agregan primero a la ruta de mañana". Capturas 1643, 1644.
3. Jueves 15: solo me salieron Doña Chela, El Jarocho y Abarrotes Dona Chela. **Meche no estaba.** Capturas 1649, 1653.
- Ese día mandé dos cierres que se juntaron. No sé si con un solo cierre también falla.

**2. Por qué la vuelta 2 no avisa que se sale a perder**
- Estos son todos los botones que toqué desde el cierre enviado:

| Paso | Botón | `data-act` |
|---|---|---|
| 1 | ¿Surgió un imprevisto? Ver opciones extra | (es un `summary`) |
| 2 | Iniciar otra vuelta | `seguir` |
| 3 | Cajas: 1, y foto | `cxR`, `cxF` |
| 4 | Guardar lo que cargué | `cxsave` |

- Después del paso 4 ya se está en ruta. **Nunca aparecen `sviniciar` ni `iniciar`.**
- `S.salida.ok` se queda en `true`, `S.cierre.sent` pasa a `false` y el odómetro inicial no cambia. Capturas 1662 a 1665.
- Es el caso en que la vuelta 1 no se ha recibido. No probé la 1.0.124 con la vuelta 1 ya recibida.

## Ya funciona
1. **El fiado se desbloquea al pagar:** Doña Chela liquidó $200 y en la vuelta 2 le pude fiar 1 caja. Captura 1668.
2. **Las cuentas cuadran:** $1,800 − $450 fiado + $200 de abono = $1,550.
3. El Jarocho, que quedó pendiente en la vuelta 1 del 14 y se atendió en la 2, no salió repetido.

## Números del día
- Subí 4 cajas en dos vueltas y las vendí; 4 vacías. 91,185 a 91,205 km. Tanque 3/4, sin gasolina. Anotado y real iguales.
