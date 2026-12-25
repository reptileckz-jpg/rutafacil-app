# Reporte del DUEÑO · parte 24 · nómina de dos semanas y cierre de abril (1.0.113)

Celular del dueño, sábado 24 de abril y sábado 1 de mayo de 2027 simulados.

## Errores, del más grave al menos grave

1. **"Cerrar el mes" dice que no falta recibir nada, y sí falta.**
   - Pasos: 1 de mayo → Gastos → Cerrar el mes → abril.
   - Esperado: que avise de los $280 de la ruta del dueño del lunes 19, sin recibir.
   - Pasó: "✓ No hay cierres sin recibir ni sueldos atrasados". El Cuadre de abril dice por recibir $1,400 y recibido $1,120. Captura 1366.
   - Sugerencia: comparar con el Cuadre del mes (`deb` contra `rec`), no solo con la lista de cierres atrasados. No cerré abril, para no bloquear la corrección.
2. **Se confirma el daño del adelanto anulado (parte 21):** al pagar dos semanas se le quitaron $700 de un adelanto que ya estaba anulado. Recibió $2,300 en vez de $3,000. Captura 1363.
3. **El lunes 19 sigue sin poder recibirse** el 24 de abril y el 1 de mayo.

## Lo que confunde

- Salen dos avisos de sueldo para la misma persona, "le debes $1,800" y "le debes $3,600", y los dos dicen "no se le paga desde el sáb 6 mar", aunque ya se le pagó en abril.

## Lo que salió bien

- Si no se paga una semana, la siguiente junta las dos: 12 días × $300 = $3,600, más un extra de $100, $3,700.
- Pagué $9,900 a cuatro empleados: caja de $10,770 a $870, exacta.
- Cerrar abril: 17 gastos y $43,349, igual que mi suma.
