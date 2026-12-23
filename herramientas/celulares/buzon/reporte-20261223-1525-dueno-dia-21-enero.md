# Reporte del DUEÑO · 1.0.103 · Día simulado 21 de enero

Redmi, administrador. `ultimaFalla` vacía. Va aparte de lo ya reportado en 1515-dueno (salir a repartir borra la venta del chofer; carga sin dinero; carga que no cabe).

## (a) Dinero y huecos, de lo más grave a lo menos grave

1. **La venta que se borra al "Corregir" no avisa al dueño.**
   - El chofer vendió $700, tocó "Corregir", cerró la app a la fuerza y la venta desapareció en los dos celulares. Luego marcó "No estaba: tenía producto".
   - Al dueño no le llegó aviso. "Lo que pasó hoy en su ruta" tampoco lo menciona. El historial solo dice "Entrega guardada en…", sin monto.
   - **Lo que lo salvó:** al recibir, conté 9 de 11 cajas y 30 de 40 kg y la app le cargó $700 de faltante. Si el dueño no cuenta, el chofer se queda el dinero. Captura dueno/055 a 060.

2. **Se paga un sueldo sin dinero en la caja.**
   - Personal → Sueldos → Pagar $500 → Sí. La caja estaba en −$3,940 y quedó en −$4,440, sin aviso. Capturas dueno/033, 034.
   - Gastos y Gastos fijos sí detienen con "No alcanza la caja". Falta esa misma ventana en **Sueldos** y en **Registrar carga nueva**.

3. **"No alcanza la caja" anota la deuda con el dueño antes de confirmar.**
   - Gastos fijos → Renta $1,500 → "Ya lo pagué" → "Dinero del dueño" → en "¿Estás seguro?" toca **Regresar**. La renta queda sin pagar, pero se quedan anotados los $1,500 que puso el dueño (la caja pasó de −$4,440 a −$2,940).
   - Con la caja en negativo, después de "Sí" vuelve a preguntar lo mismo y anota otros $1,500 en cada vuelta. Quedaron **$4,500 de préstamo por una renta de $1,500**: una vuelta por "Regresar" y dos por la repetición.
   - Calcula lo que falta como si la caja estuviera en $0 ("Hay $0 en caja") y no en negativo. Capturas dueno/038 a 043.

4. **Lo que el negocio le debe al dueño no se ve en ninguna pantalla** ni se puede devolver. En el código, `S.aportes` solo se usa para sumar a la caja (`aportesTot`).

5. **Cierre con más gastos que cobros.** El chofer cobró $260 y anotó $980 de gasolina y $350 de "cosas".
   - Al recibir dice "debe regresar: Efectivo −$1,070". No se entiende que es el negocio quien le debe al chofer.
   - En "¿Qué llegó?" la casilla trae **1,070 en positivo**, aunque la etiqueta dice "debe −$1,070".
   - Después de recibir: la caja no cambia y los $1,070 no aparecen a favor del chofer en su sueldo.
   - El Cuadre se contradice: "Entregaron −$1,070", "Recibiste $0" y el cierre ya recibido sale como **"falta recibir"**. Capturas dueno/044, 054 a 058.

6. **La caja negativa no tiene salida.**
   - Descuadres dice "anótalo como préstamo tuyo al negocio", pero no hay botón, y el buscador de Más no encuentra "préstamo" ni "meter dinero". Capturas dueno/029, 030.
   - En "Cierre de caja" conté $0 y dice "sobran $1,440". Lo registré y la caja sigue en −$1,440. Capturas dueno/048, 049.

7. **Gasolina falsa.** Salió "Lleno", anotó 40 L y regresó en 1/2 con 20 km.
   - Sí llega "solo le cabían unos 0", pero como aviso normal, no urgente.
   - Al recibir no dice nada del tanque, solo "Kilometraje de más: 12 km". Captura dueno/054.
   - El gasto de $350 en "cosas", con foto negra, no avisa en el momento.

## (b) Confuso para el dueño

8. Al recibir sale **"Todo cuadra ✓"** y, al tocar Terminar, "Faltan 2 cajas de roatán, 10 kg de macho". Esa pantalla solo revisa el efectivo. Capturas dueno/058, 059.
9. El gasto "Para un vehículo" no pregunta para cuál; hay que adivinar que va en "¿Es de algo en especial?", y deja seguir con "No". Captura dueno/051.
10. Inicio se contradice: "todavía sin clientes: pásatelos en Rutas" y abajo "Mi ruta de hoy: 2 clientes". Captura dueno/045.
11. El ejemplo de la nota en Descuadres trae el nombre de una persona ("Ej. … dice que las dejó con"). Mejor "Ej. El chofer dice…". Captura dueno/029.
12. Sospecha, sin comprobar: el botón Gastos de "Más" no respondió dos toques seguidos y al tercero sí. Quizá la pantalla se redibuja cuando llegan datos del chofer.

## Lo que sí funcionó
- Faltante de 2 cajas y 10 kg: $700 exactos, al sueldo del chofer; la bodega quedó bien (27 maduras, 90 kg).
- Las sumas del Cuadre del día cuadran: 60.45 − 2,830 − 14 − 550 = −3,333.55.
- Gastos y Gastos fijos detienen el pago si no alcanza la caja.
