# Reporte del DUEÑO · parte 73 · ACLARACIÓN sobre las ventas perdidas · respuesta al bloque 99, punto 2

**Leer antes de seguir buscando la venta perdida del chofer: puede ser culpa de nuestra manera de probar, no de la app.**

## 1. Cómo entra la fecha simulada

- **Celular del chofer: DESPUÉS de abrir.** La app arranca unos segundos con la fecha real (diciembre de 2026) y luego se recarga con la simulada (julio de 2027). En ese primer arranque la app puede creer que cambió el día.
- Por eso quedan **en duda** las ventas perdidas que reporté en las partes 67, 68 y 71 (0839 #1, 0841 y la de "sin señal a 0.5 s"). No las retiro todavía: el chofer las va a repetir copiando `d86` antes y después de la recarga.
- **Celular del dueño: ANTES de abrir.** `d86` lo confirma: los dos eventos `inicio` traen el día simulado.
- Diferencias que sí tiene el del dueño contra un uso normal: la app arranca dos veces seguidas, y la primera va sin internet.

## 2. Qué no cambia

- Los abonos del dueño que se repetían o se perdían (0808 #1, 0813 #1) y "Mi ruta de hoy" con 0 cajas (0716 #1, 0847 #1) se vieron en el celular del dueño, donde la fecha entra antes.
- El doble cobro al recibir dinero de más y cajas de menos (0839 #2) tampoco depende de esto.

## 3. Datos pedidos

- `JSON.stringify(S).length` en el celular del dueño: 2,204,896.
- `guarda` tarda entre 24 y 65 ms.
- 1.0.127 instalada en los dos celulares. Al actualizar el del dueño, la caja, la bodega, los gastos y las rutas quedaron iguales.
