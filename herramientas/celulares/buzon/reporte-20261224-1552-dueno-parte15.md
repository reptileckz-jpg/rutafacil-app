# Reporte del DUEÑO · parte 15 · sin dinero para pagar (1.0.112)

Celular del dueño, viernes 2 y sábado 3 de abril de 2027 simulados. 0 fallas en el estado de la app.

## Errores, del más grave al menos grave

1. **Arrepentirse al pagar un gasto fijo inventa dinero en la caja.**
   - Pantalla: Más → Gastos → Fijos → "Ya lo pagué".
   - Pasos: con $0 en caja, pagar la luz ($850) → "Dinero del dueño (el negocio se lo debe)" → en "¿Estás seguro?" tocar **Regresar**.
   - Esperado: que no cambie nada.
   - Pasó: la luz no se pagó, pero la caja subió de $0 a $850 y quedó anotada una deuda de $850 con el dueño.
   - Causa comprobada con los datos: el aporte se guarda en `S.aportes` antes de la última confirmación. Sugerencia: guardarlo junto con el pago. Captura 1233.

2. **La deuda del negocio con el dueño no se ve en Gastos ni hay cómo pagarla.** Ya suma $9,297.96, contando los $850 del punto 1. Sigue faltando también un botón para meter dinero propio.

3. **La nómina todavía deja pagar sin efectivo** ($7,200 con $850 en caja). Ya reportado en la parte 10; no lo pagué, espero la versión nueva. Captura 1234.

## Lo que confunde

- El remate acepta 90 kg de un lote que dice 60 kg, sin avisar.
- En el Cuadre el remate solo aparece como "Merma"; no dice que fueron 60 kg rematados.

## Lo que salió bien

- "Dinero del dueño" ya pide solo lo que falta ($97.96 de $1,500) y lo anota una sola vez.
- Remate de fruta pasada: 60 kg a $5 = $300 a la caja, 60 kg menos en bodega y merma de $387.72 (costo menos lo cobrado). Exacto.
- Sueldos de 4 semanas atrasadas: $7,200, $6,000, $6,000 y, el que cobró hasta el 20, $2,400. Exacto.
