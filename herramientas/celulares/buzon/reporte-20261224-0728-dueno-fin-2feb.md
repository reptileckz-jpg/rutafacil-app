# Dueño · martes 2 de febrero simulado · RF Pruebas 1.0.107

## Errores, del más grave al menos grave
1. **GRAVE · Reabrir un cierre borra gastos ajenos.** Ya va en el reporte de las 07:25. Dato nuevo: al recibir después el cierre del chofer B, su gasto de $50 **no regresa**. Solo volvieron los $40 del que reabrió.
2. **DINERO · Las multas no se restan de la ganancia.** Registré una multa de $500 pagada por el negocio. La caja bajó bien, pero el Cuadre dice −$677.46. Con la multa y los $50 borrados serían −$1,227.46. La mete en mantenimiento ("se paga del fondo del desgaste"), y una multa o un choque no es desgaste. *(captura 685)*
3. **DINERO · "Pago por día" cuenta días sin trabajar.** Un empleado sin una sola ruta sale con "Días trabajados esta semana 10" y $3,000. Solo cuenta el calendario menos las faltas. Debe usar los días con ruta o preguntar. *(captura 676)*
4. **Gasolina que no cuadra, sin aviso.** La Tornado dice "Rendimiento sin datos", pero tiene 5 cargas: 100.95 litros para 69 km, 0.68 km/L. `rendInfo` las quita por imposibles y no lo dice. Es la señal de gasolina robada o mal anotada. Propongo: "5 cargas no cuadran, revísalas". *(captura 683)*
5. **La carga calcula la ganancia con un precio viejo.** Dice "Ganas $16.40, 7%" con $260 guardado, y abajo "Precio de hoy $280". Serían $36.40. También ofrece un "precio intermedio" de $278, menor que el de hoy. *(captura 671)*
6. **Descuadres: 20 casos "Abiertos" y solo 4 pendientes.** Los 14 faltantes que ya se descontaron del sueldo deberían estar en "Resueltos". *(captura 680)*
7. **Caso de taras:** dice "NO se ha recibido" en cierres del 25 y 26 de enero que sí se recibieron. *(captura 681)*
8. **La última pregunta del segundo cierre enseña el dinero del primero:** "Entregas $880 (debías $1,160)". Lo guardado está bien; solo confunde.
9. **52 ventanas urgentes al abrir.** La 1.0.108 dice que ya las junta; lo pruebo.
10. Bodega dice "amarillas" en el conteo y "maduras" en lo demás.

## Funciona bien
- **Descuadres → Taras** enseña el día en que dejó de cuadrar, cada lugar y cada movimiento. Muy útil.
- **Base + comisión:** $300 + 5% de $1,860 − $100 de faltante = $293. Por caja y kilo: $70. Lo fiado no paga comisión hasta cobrarse.
- **Pagar todo a un proveedor:** 3 pasos claros, caja exacta y "Sin deuda". El botón sigue escondido.
- **Multa:** sale de la caja, queda en Gastos y se puede deshacer.
- **Maduración:** dos lotes a la vez, 28 cajas y 292 kg exactos.

## Cuentas del día, exactas en caja y bodega
- Cierres: $510 y $1,160. Ventas $1,400 y abono $360.
- Fruta: 28 cajas − 5 vendidas = 23; macho, 292 kg. Vacías: 50.

- **ultimaFalla:** ninguna.
