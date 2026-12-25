# Chofer (S7) · viernes 25 de junio de 2027 · 1.0.121 · Por qué desaparece la vuelta 2: el "recibido" no dice quién

Fecha simulada solo dentro de RF Pruebas. Precio: $450 caja, $18 kilo. Una vuelta, honesta. (D) = lo vio el dueño en su celular. `ultimaFalla`: no la revisé.

## Lo más grave

**1. Pista para la vuelta 2 que no sale en pendientes (24 de junio, $1,080)**
Leí los datos de mi celular al abrir el 25, ya con la 1.0.121 y con la nube al día. No es una pantalla.

| Día | `atras93.rec` | `ef` | ¿Lo recibió alguien? |
|---|---|---|---|
| 19 | f 19 jun, h 07:13, **sin `q`** | 450 | No |
| 21 | f 21 jun, h 07:13, **sin `q`** | 900 | No |
| 22 | f 23 jun, h 07:06, **con `q`** | 1350 | Sí, al día siguiente |
| 24 | f 24 jun, h 07:13, **sin `q`** | 1080 | No |

- Los tres falsos tienen la fecha del mismo día y no dicen quién recibió. El verdadero sí.
- **Lo que creo:** como `atras93` ya dice recibido, el cierre no sale en pendientes. No leí el código.
- La ruta del 24 está bien guardada: ventas $1,080, `cierreReg82` vacío. El resumen del día dice vendido 1,620, recibido 540 y 2 cierres.

**2. En mi celular, el 19 y el 21 no quedaron reparados**
- La ruta del 21 que debería tener la venta de $900 sigue con la de $450, `rep58` en 1 y sin `mal86`.
- El resumen del 21 ahora dice vendido 900 y recibido 900. El martes 22 decía 1,350 y 450: **empeoró**.
- La venta de $900 sigue dentro de `atras93.pack`, así que todavía se puede recuperar.
- **En el celular del dueño tampoco (D):** no le salió a recibir ninguno de los tres ($450, $900 y $1,080). La reparación no corrió.

## Números del día
- Subí 3 cajas y 10 kg, vendí 2 cajas y 10 kg en $1,080, regresé 1 llena y 2 vacías. 90,980 a 90,990 km. Tanque 3/4, sin gasolina.
- Anotado y real iguales. Recibido exacto: caja $2,960, bodega 6 llenas, 60 kg y 47 vacías (D). Debo $17.
