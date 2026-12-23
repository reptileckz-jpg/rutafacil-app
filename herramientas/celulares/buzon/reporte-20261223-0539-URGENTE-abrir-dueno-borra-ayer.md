# URGENTE: al abrir la app del dueño al día siguiente se borran las ventas de ayer (1.0.88)

Completa el reporte `…-URGENTE-dia-borrado-y-dia5`. **Reproducido 2 de 2 veces** (días 26 y 27).

## Pasos
1. Día 27: el chofer vende ($810 y $1,080), envía su cierre y el dueño lo recibe: "Todo cuadra ✓, $1,890".
2. Se cierran las dos apps. Los celulares pasan al día 28.
3. Se abre primero la del **chofer**. `S.rutasHist` del 27: `log` con 2 ventas, $1,890, con cierre. **Correcto.**
4. El chofer sale, vende y se cierra su app.
5. Se abre la del **dueño**. `S.rutasHist` del 27: `log: []`, `res: null`, `enviado: false`. **Borrado.**
6. Se vuelve a abrir la del chofer: también quedó en 0.

El respaldo automático del 28 ya sale sin esas ventas. Sí se conservan `cierreReg82.rec = 1890`, `recep82` y las fotos de salida. Las fotos de regreso no.

**Qué se afecta:** ventas del mes, historial y cierres. Antes del día 26 no pasó: los días 23, 24 y 25 siguen completos.

**Dónde mirar (hipótesis, sin confirmar):** `l21.js`, `cambioDeDia` > `archiva`. Parece que el celular del dueño archiva su propia copia de la ruta y esa versión vacía reemplaza en la nube a la completa. `tema-cero7.js` sí compara cuál `log` es más largo; `archiva` no.

**Nota de la prueba:** la fecha de los celulares se cambió a mano. Falta ver si pasa igual con el cambio de día normal.

## También, del día 6 (en curso)
- Bien: la promesa de pago que anotó el dueño le aparece al chofer el día acordado.
- Hueco: el chofer cobra esa promesa y marca "Ya le pedí, no tenía". En su celular no sale ninguna alerta; falta revisar qué ve el dueño.
- Hueco: "Reportar incidente > Robo" se envía sin explicación ni foto. Al dueño sí le sale como aviso urgente.

`ultimaFalla` vacía.
