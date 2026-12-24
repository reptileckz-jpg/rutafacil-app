# Reporte del DUEÑO · URGENTE · dos choferes cierran el mismo día · 1.0.103

Redmi, administrador, 23 de enero. `ultimaFalla` vacía.

## 1. GRAVÍSIMO: al recibir al primer chofer, su conteo se le pega al segundo
**Pasos**
1. Los dos choferes mandan su cierre con segundos de diferencia. Llegan completos y separados (dueno/234).
2. Recibo al chofer 1: 5 cajas de 6, 30 kg, 2 vacías. Se le anota faltante de $260. La bodega queda bien: 6 cajas, 40 kg, 4 vacías.
3. Abro el del chofer 2 **sin contarle nada**. Ya dice "Recepción en bodega confirmada: 5 cajas, la app esperaba 1; 30 kg, esperaba 10; 2 vacías, esperaba 4. **Se anotó como faltante** (del chofer 2) $260". Captura dueno/243.
4. Lo recibo completo: $500, 1 caja, 10 kg, 4 vacías. Dice **"Todo cuadra ✓"**.

| | Esperaba | Quedó |
|---|---|---|
| Caja | −$3,540 | −$3,540 ✓ |
| Cajas maduras | 7 | **6** |
| Kilos | 50 | **40** |
| Vacías | 8 | **4** |

**Se pierden 1 caja, 10 kg y 4 vacías.** El faltante de $260 sí quedó guardado solo a nombre del chofer 1; en la pantalla del 2 es falso. Por dentro, `nbRGet(7,'recep')` es la recepción del 4.

Por el código, 98e13f2 (`id79`/`k79`) parece cubrirlo, pero su nota solo habla de segunda vuelta y día siguiente. **Agreguen una prueba con dos choferes el mismo día.** Yo lo repito cuando salga la versión.

## 2. GRAVÍSIMO: recibir un cierre en negativo no se entiende y no enseña el gasto
- Pantalla: "debe regresar Efectivo −$320". "Lo que pasó hoy en su ruta" dice 10 cosas, enseña 6 y **no incluye la gasolina de $940**. El estacionamiento del otro chofer sí sale. Capturas dueno/235, 236 y 244.
- La casilla de efectivo viene llena con **320 positivo**.
- Si pones $0 dice "**Sobran $320**. Entregó $0 y debía −$320", y solo puedes "Guardarlo en la caja" o "se le regresa". Falta "No acepto este gasto". Captura dueno/238.
- Al guardar, la caja no se mueve, pero el historial dice "sobrante $320: a la caja".

## 3. SERIO: "Apoyar a otro chofer" reabre un cierre ya enviado
- El chofer 1 ya había mandado su cierre. Al aceptarse el apoyo, vuelve a "no enviado" y **su tarjeta desaparece del Inicio del dueño sin avisar**.
- Tampoco avisa que los choferes se pasaron un cliente. Solo queda en el historial. Captura dueno/228.
- Dice "trae 0 cajas" cuando trae 6 cajas y 30 kg.

## 4. Pantalla del cierre del chofer 2
- "Gastos **$3,450**" y "Ganancia del día −$3,214.48", cuando él solo gastó $300.
- "Cargó más en bodega 3 cajas" y "Cambios de fruta 1", que no son suyos.

## 5. SERIO: Vehículos
- Las dos camionetas dicen "🏠 En bodega" con los choferes en la calle. Captura dueno/229.
- Vehículo nuevo con aceite "No sé" y seguro, tarjeta y verificación "sin registrar": dice "Aceite: faltan 10,000 km" y "**✓ Todo al día**". Capturas dueno/229 y 231.

## 6. Confuso
- "Hoy es día de pago: toca pagarle su semana: **$0**", con botón "Pagarle ahora". Captura dueno/241.
- El botón "+" no tiene "Pagarle a un proveedor" ni "Vender en bodega". Captura dueno/233.
- "NO entregó sus 1 tickets", aunque el dueño no contestó esa pregunta.

## Lo que sí funcionó
- Dos cierres casi al mismo tiempo: sin duplicados ni perdidos, y el efectivo del segundo exacto.
- **La caja vendida sin registrar sí se descubrió al contar.**
- **Más → Descuadres:** todo en un lugar, con "Qué pasa" y "Dónde buscar", y la cuenta de taras suma bien. Solo le faltan botones que lleven al lugar. Capturas dueno/225 a 227.
