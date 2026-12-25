# Reporte del DUEÑO · parte 55 · URGENTE: las dos reparaciones "de una vez" no corren (1.0.121)

Completa el punto 2 del reporte 54. Viernes 25 de junio de 2027 simulado.

La limpieza de avisos falsos del encargado (`encLimpia86`) falló igual que la reparación de la segunda vuelta (`rep86c`):

| Reparación | Marca | Resultado |
|---|---|---|
| `rep86c` (vueltas del 19 y 21) | `S.rep86c = "2027-06-24"` | Nada reparado |
| `encLimpia86` (avisos falsos) | `S.encLimp86 = "2027-06-24"` | Siguen 48 avisos falsos, 38 de 42 gastos y 8 mermas con `enc86`; sin nota en el historial |

- Los datos cumplen las condiciones de las dos funciones.
- Las dos ponen la marca en la primera línea y corren dentro de `render`. Lo más probable es que el primer dibujo ocurra antes de cargar los datos del negocio: no hay nada que reparar, la marca se guarda y ya no vuelven a intentar.
- **Sugerencia:**
  1. No correr hasta que los datos hayan cargado (por ejemplo, `NB.listo` y con `rutasHist` presente).
  2. Poner la marca al final.
  3. Usar nombres de marca nuevos, porque en los celulares que ya abrieron la 1.0.121 las actuales están puestas.
  4. Probarlo cerrando y abriendo la app con datos en la nube, no solo poniendo la marca en `null`.
- Si esto llegara a la app real, estas reparaciones tampoco correrían ahí.

En la nueva vuelta del encargado probaré lo demás de la 1.0.121: el límite por día, los pagos a proveedor y la merma.
