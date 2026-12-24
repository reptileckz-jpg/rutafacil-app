# Reporte del DUEÑO · parte 12 · URGENTE de dinero (1.0.112)

Celular del dueño, lunes 22 y martes 23 de marzo de 2027 simulados. 0 fallas en el estado de la app.

## 1. El efectivo de la ruta del dueño ya no se puede recibir al otro día

- Pantallas: Salir a repartir → Cierre; al día siguiente, Inicio, Rutas y Cuadre.
- Pasos:
  1. El dueño sale a repartir con 3 cajas. Entrega 1, cobra $280 y un abono de $70.
  2. Hace su cierre: "Entregas $350". Sale "Cierre enviado · Pendiente de recibir $350".
  3. **No toca "← Volver a administrador".** Cierra la app.
  4. Al día siguiente la abre con su PIN.
- Esperado: "📥 Cierre atrasado · Recibir" en Rutas y en Inicio.
- Pasó: no sale en Inicio, Pendientes ni Rutas. La caja sigue en $822.04 y los $350 no entran nunca.
- Cuadre del lunes sí lo dice ("Cierre 1 · falta recibir · Recibiste $0"), pero no trae botón para recibirlo.
- La fruta sí quedó bien: 5 maduras y 2 vacías. La deuda del cliente también bajó de $70 a $0.
- Datos: la ruta está en `S.rutasHist` con `enviado:true` y `cierreReg82:null`, pero `S.atras93` no tiene la clave `2|2027-03-22`.
- Comparación: el 8 de marzo el dueño sí volvió a administrador antes de cambiar de día, y ese cierre sí se guardó.
- Causa probable: `atrasGuarda93` (`tema-rutadia.js`) no corre cuando el dueño se quedó dentro de su ruta. Falta confirmarlo.
- Sugerencias:
  - Al abrir un día nuevo, revisar `rutasHist`: todo lo enviado y no recibido debe quedar en `atras93`.
  - Poner "Recibir" en Cuadre, junto a "falta recibir".
  - Cuando el dueño termina su propia ruta, ofrecer ahí mismo "Pasar a la caja".
- Capturas 1196 a 1200.

## 2. Tres distancias para la misma vuelta

Paso 7: 1 km de ida y 1 de regreso. Al iniciar: "~20 km, sale con pérdida". En el cierre: "Tu ruta mide ~5 km". Es la falla 6 de la parte 11, con un dato más. Capturas 1189, 1194.

## Lo que salió bien

- Venta y abono juntos: pidió $350 exactos.
- Cajas del cierre: salieron 3, entregada 1, regresan 2, y 1 vacía.
- Pagar dos semanas juntas: $2,400, caja y recibo exactos.
