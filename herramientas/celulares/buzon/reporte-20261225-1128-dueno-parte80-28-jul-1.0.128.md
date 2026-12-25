# Reporte del DUEÑO · parte 80 · miércoles 28 de julio simulado · 1.0.128

## 1. Fallas

1. **El permiso de mayoreo por 1 caja sirve para más cajas.**
   - Pasos: el chofer pide mayoreo para 1 caja a $430. Al dueño le sale "1 caja a $430 (normal $450)" y contesta "Sí, hoy sí". El chofer vende **2 cajas** a $430; con 3 también lo dejó pasar al cobro (no la guardó).
   - Esperado: que valga solo para las cajas autorizadas, o que pida otro permiso.
   - Pasó: se guardó. Al dueño le llega "dio precio de mayoreo a mano: 2 cajas a $430 · dejó de cobrar $40", pero no dice que había autorizado 1.
   - Bajar más el precio (a $421) sí pide otro permiso. Capturas 1874 y 1875.
2. **Se pierde la respuesta del dueño en una petición vieja.** La del 20 de julio la contesté "No"; hoy aparece como "se acabó el tiempo" (`S.mayPide`, `est` pasó de `no` a `tiempo`).

`ultimaFalla`: no hubo en ninguna.

## 2. Arreglado y comprobado (bloque 100, puntos 2 y 4)

- **Venta cobrada y cancelada: ya se cobra una sola vez.** El chofer se quedó con $450 y la caja no regresó. Contesté "se le cobra" y al contar escogí "Faltante". Quedó $450 en total, y el historial dice "No se le cobró dos veces".
- **Mayoreo debajo del mínimo:** pedir $400 ya no se manda; dice "El mínimo por caja es $420".
- **Tercera opción al faltar cajas:** ya sale "Se vendieron y la app no las guardó (el dinero sí llegó)". Se prueba mañana con una venta perdida de verdad.

## 3. Lo que cuadró

- $860 de mayoreo más $900 = $1,760. Caja de $13,411.93 a $15,171.93; bodega 13 cajas, 15 kg y 144 vacías.
- El permiso contestado le llegó al chofer en menos de 2 minutos.
