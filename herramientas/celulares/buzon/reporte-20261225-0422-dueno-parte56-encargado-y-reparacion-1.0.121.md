# Reporte del DUEÑO · parte 56 · La reparación corrió desde el otro celular, y trampas del encargado (1.0.121)

Viernes 25 y sábado 26 de junio de 2027 simulados. Los dos celulares en 1.0.121.

## 1. Corrección a los reportes 54 y 55: la reparación sí sirve, pero no corrió en el celular del dueño

- En el celular del dueño se marcó como hecha sin reparar nada. Al entrar el chofer como **encargado** en el suyo, sí corrió y llegó por la nube.
- **Resultado exacto:** la caja bajó $900, y los cierres del 19 ($450) y del 21 ($900) volvieron a pendientes con aviso URGENTE. Las ventas del 21 regresaron a $1,350.
- **Los recibí:** caja $1,610, $2,060 y $2,960; bodega 6 llenas y 47 vacías, 7 y 48, 8 y 50. La comisión ya cuenta la venta recuperada.
- Queda por corregir que no corra antes de cargar los datos: un dueño sin encargado se queda sin reparación.
- **La vuelta del 24 ($1,080) sigue sin poderse recibir** (punto 1 del reporte 54).
- **Pista para detectarlas:** en `atras93`, un recibido falso trae `rec` sin `q` (quién lo recibió). El del 22, que sí se recibió, trae `q`. Así están el del 24 y así estaban los del 19 y 21.

## 2. Hueco que queda

2. **El encargado puede descontar fruta sin permiso ni foto.**
   - Pasos: Bodega → "Fruta madura pasada de tiempo" → 10 kg de macho → "Ya no está" → "No sé" → "Sí, registrar".
   - Esperaba el mismo freno que en "Registrar como merma". Pasó: descontó 10 kg (60 a 50), $114.62. En esta prueba se los llevó.
   - Al dueño sí le llega: "anotó merma: Ya no estaba… Revisa que sea real".

## 3. Cosas confusas

3. **"Bienvenido de vuelta: 266 cosas hechas por el encargado".** Hizo unas 6. No dice cuáles ni menciona los $300 que se le dejaron. Captura 1749.
4. **El precio que bajó el encargado ($400, menos que el mayoreo de $420) se queda** al regresar, y la hoja no lo dice (ya pendiente).
5. **"Me voy de vacaciones", paso 6:** el resumen no enseña el efectivo que se le deja. Captura 1739.
6. **El encargado ve el sueldo por pagar de todos** en Personal, y el costo y la ganancia por caja. Cuadre y Estadísticas sí están cerrados. Conviene que el dueño decida si debe verlos.

## 4. Lo que ya quedó bien (1.0.121)

- **Límite de $500 por día:** pagó $300; otros $300 y un gasto de $100 quedaron frenados, porque suma pagos y gastos.
- **Avisos URGENTES:** llegaron el pago a proveedor, el gasto, la merma y las dos solicitudes. Al negar los permisos no se movió la caja.
- **Merma:** frenada por "Registrar como merma" y por conteo.
- **Anular un gasto:** el encargado no puede. Al anularlo el dueño, pregunta si ya le regresaron el dinero; con "no", la caja queda igual y se le anotan $150.
- **Viernes 25:** caja $1,880 a $2,960; bodega 6 llenas, 60 kg y 47 vacías.
- **Sueldos del 20 al 26:** $1,200 + $165 de comisión − $167 = $1,198; segundo chofer, $1,500. Caja $1,762 y $262.
