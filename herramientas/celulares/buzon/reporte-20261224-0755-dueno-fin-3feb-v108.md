# Dueño · miércoles 3 de febrero simulado · RF Pruebas 1.0.108

## Los 12 arreglos de la 1.0.108
| # | Arreglo | Resultado |
|---|---|---|
| 1 | Precio a medias | ✅ Letra por letra no se guarda; avisa si cambia más de 30% |
| 2 | Venta abajo del costo | ✅ Llega URGENTE con el costo. Son 3 avisos de la misma venta |
| 3 | Tarjeta por confirmar | ⚠️ El banco no sube, bien. "No llegó" cobra de menos (error 3) |
| 4 | Encargado | ⚠️ Ya entra y recibe, pero con permisos de más (error 1) |
| 5 | Pedido muy grande | ⚠️ Tarjeta excelente. Al decir "No es cierto" el pedido no se quita (error 8) |
| 6 | Mayoreo con pocas cajas | ⚠️ Pide permiso, pero el "Sí" no sirve abajo del mínimo (error 5) |
| 7 | Quitar cliente a media entrega de otro | ❌ Al tocar "Entendido" se borra lo capturado (`l90.js:35`) |
| 8 | Muchas ventanas urgentes | ❌ A medias: "Después" las abre una por una (error 7) |
| 9 | "Ya le pedí, no tenía" | ✅ Avisa y pide llamar al cliente. Sale 3 veces |
| 10 | Vacaciones | Sin repetir todavía |
| 11 | Aviso de pago al chofer | Sin repetir todavía |
| 12 | Hoy por canal | ✅ Suma a los dos choferes |

## Errores, del más grave al menos grave
1. **GRAVE · El encargado puede más de lo que promete la ficha.** Dice "No ve ganancias ni estadísticas", pero ve el neto, la ganancia y los costos, y entra a sueldos y pagos. También puede recibir **su propio cierre**. Al dueño no le llega ningún aviso. Propongo: sueldos, pagos, préstamos y ganancias solo para el dueño; el cierre propio, nunca.
2. **GRAVE · El historial firma con otro nombre.** Lo que hizo el encargado al recibir al chofer 2 quedó a nombre del chofer 2, como si se hubiera recibido solo. Causa: `base-v38.html:2220`, `quien()` usa `S.chofHoy`; debe usar `S.enc.ch`.
3. **DINERO · Tarjeta que "No llegó" cobra de menos.** 2 de 2 veces: de $300 anotó $287.82 y de $280 anotó $268.63. Le quita la comisión, y esa comisión ($12.18 y $11.37) se queda en Gastos aunque el cobro nunca existió. Además dice "transferencia". *(capturas 710 y 730)*
4. **GRAVE · Un cliente queda en dos rutas.** Lo pasé del chofer 2 al 1 y lo regresé, con la app del chofer 1 cerrada. Al 1 le salió "Ya no vayas…", pero siguió en su ruta; "7 clientes hoy" y eran 6. Con la app abierta sí se quitó en 6 segundos. *(capturas 701, 702 y 706)*
5. **DINERO · Permiso de precio sin avisar que se pierde.** La tarjeta decía "1 caja a $200 (normal $280)", sin decir que cuesta $243.60. Al decir que sí, el chofer tampoco pudo vender: el mínimo de $255 lo frena (`base-v38.html:2957`). Y el dueño puede poner un mínimo abajo del costo sin aviso. *(capturas 711 y 718)*
6. **DINERO · Dos ganancias distintas para febrero.** Estadísticas dice −$12,289 y Cuadre −$13,961. Estadísticas no resta sueldos.
7. **"Después" no pospone los urgentes.** Con 53 avisos tuve que tocar "Después" 47 veces. Causa: `popdesp` llama a `popSig()` y `tema-buzon82.js:176` solo enseña la lista con `popI` en 0. *(captura 693)*
8. **El pedido rechazado sigue vivo.** Dice "500 cajas · Mañana · Salió a reparto", cuenta como "1 por surtir" y no hay botón para quitarlo. *(captura 727)*
9. **Consejo de "sale con pérdida" incompleto.** Es muy útil y sus números son exactos, pero no cuenta los 30 kg de macho: decía −$75.80 y con ellos serían unos +$125.
10. **Teléfono nuevo en Bienes:** el gasto fijo se llama "Plan … (undefined)", pide pagar enero aunque se compró el 3 de febrero, y no pregunta de dónde salieron los $3,200. *(captura 708)*
11. **Todos los clientes dicen "Sin historial"**, aunque uno lleva 22 compras. Y dice "0 Morosos" mientras Cobranza dice "1 vencido". *(captura 724)*
12. **Excel:** 15 de 21 gastos salen sin fecha, y al exportar la app no dice que guardó ni dónde.
13. **Textos de Estadísticas:** "miércoles 3 de febrero (ayer)" siendo hoy; "Registrado hoy" suma 14 días; "Mensualidades de crédito $0" con $12,160 pagados.
14. **Permisos muy abajo:** la tarjeta que caduca en 5 minutos sale 5 pantallas abajo en Inicio. Debe ir hasta arriba.
15. **Pantallas muy largas:** Ajustes mide 25 y no tiene buscador; Inicio mide 9; Personal enseña 43 pendientes antes de la gente.
16. **El desgaste de un vehículo bajó solo de $0.70 a $0.25 por km.** Pasó después de borrarse la ponchadura de $1,200; puede ser consecuencia de esa falla.

## Funciona bien
- **Cierres, caja y bodega exactos:** $820 y $760; bodega 15 cajas, 292 kg y 58 vacías.
- **Excel:** 7 hojas; ventas de enero $16,312 y febrero $5,980, iguales a la app.
- **Mayoreo mínimo del día** con el costo a la vista, **letra grande** sin cortes, gastos fijos por mes y revisión automática de cuentas.

- **ultimaFalla:** ninguna.
