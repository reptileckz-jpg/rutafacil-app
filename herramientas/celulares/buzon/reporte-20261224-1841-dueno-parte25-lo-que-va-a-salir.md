# Reporte del DUEÑO · parte 25 · "Lo que va a salir" (1.0.113)

Celular del dueño, lunes 3 de mayo de 2027 simulado, con "Letra más grande".

## Errores, del más grave al menos grave

1. **"Lo que va a salir" cuenta una semana de sueldos cuando ya son dos.**
   - Pasos: no pagar la nómina del 25 de abril al 1 de mayo → lunes 3 de mayo → Gastos → "Lo que va a salir" → Semana → "Ver fecha por fecha".
   - Esperado: $6,000 atrasados, que se deben ya, y otros $6,000 para el sábado 8: $12,000.
   - Pasó: solo $6,000, puestos en el sábado 8 como "esta semana, como en Sueldos". En Personal, esos $6,000 son de la semana **pasada**. El dueño cree que le faltan $22,478, y serían unos $28,478. Captura 1367.
2. **Los montos se salen del cuadro.** En esa misma lista, "$1,800", "$1,500" y "$14,400" pasan la orilla de la tarjeta (hasta 27 px) y la flecha "›" cae en otro renglón. El nombre y la palabra "Sueldos" salen partidos con guion. El botón redondo de bajar tapa texto. Captura 1367b.
   - Sugerencia: monto y flecha juntos sin partirse, y el nombre en un renglón con "esta semana" abajo, en letra chica.

## Lo que salió bien

- El total ($23,348) es igual a la suma de sus 10 renglones.
