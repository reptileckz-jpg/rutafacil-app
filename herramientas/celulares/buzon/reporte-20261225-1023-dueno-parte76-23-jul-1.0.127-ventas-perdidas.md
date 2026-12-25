# Reporte del DUEÑO · parte 76 · viernes 23 de julio simulado · 1.0.127 · conclusión de las ventas perdidas

**Resuelve la duda de la parte 73: en el caso de hoy fue la app, no nuestra manera de simular la fecha.**

## 1. Tabla del chofer (cada venta: 1 caja de $450 y abono de $1)

| Señal | Cierre a la fuerza | Resultado |
|---|---|---|
| Con señal | 0.5, 0.8, 1, 1.5 y 3 s, y deslizando desde recientes | 6 de 6 guardadas, sin duplicar |
| Con señal (jueves 22) | 0.5 y 3 s | 2 de 2 guardadas |
| **Sin señal** | **0.5 s** | **Perdida.** No volvió ni con señal |

- En la 1.0.125, con el mismo guion, se perdían 4 de 7 con señal: el bloque 99 mejoró mucho.

## 2. Por qué no es el método

- El chofer leyó antes de recargar en las 8 aperturas: con la fecha real, la app todavía no había cargado `S` y `d86` no tenía ningún `inicio` con esa fecha.
- En el caso perdido, `abre` encontró la copia del celular (`c0`, mismo día) con 6 ventas y no con 7: **la venta no alcanzó a escribirse.**
- Lo del 17 y el 20 fue con el mismo guion; lo más probable es que también fuera la app, pero esos días no se hizo esta lectura.

## 3. Falla que sigue

1. **Sin señal, una venta se pierde si la app se cierra medio segundo después de guardarla.**
   - Sugerencia: no enseñar "Entrega guardada" ni dejar pasar a otra pantalla hasta que termine la escritura en el celular.
   - Consecuencia: el chofer entregó $3,157 y la app esperaba $2,706. La caja vendida solo se pudo poner como faltante o como merma (pendiente 0839 #2). Escogí merma: el Cuadre muestra $373.86 de merma falsa y el chofer pierde $10 de comisión.

`ultimaFalla`: no hubo en ninguna.

## 4. Lo que cuadró

- Los abonos de ayer: el chofer vio la misma deuda que el dueño.
- Mi venta del 22 sigue en el historial el 23.
- Contando lo real: caja $13,769.93; bodega 13 cajas, 15 kg y 132 vacías.
