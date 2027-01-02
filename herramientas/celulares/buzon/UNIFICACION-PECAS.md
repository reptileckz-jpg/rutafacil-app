# Unificación: versión de Pecas + versión de la nube (1.0.136)

Rama: `unificar-pecas`, desde `ccr-9313fe8c-6vvl6f`. **No está publicada** y no se armó la APK real.

## Sobre qué versión trabajó Pecas
Pecas partió de la **1.0.135** (bloque 107). Le faltaban las capas 211-216 de `tema-buzon86.js` (APK 1.0.136). Por eso su buzon88 y parte de las 92, 96 y 97 repetían arreglos que ya estaban hechos. Aquí la base es la 1.0.136 y encima va lo de Pecas.

No existe capa 105: ese número fue el bloqueo vertical de Android.

## Capa por capa

| Capa | Resultado | Qué se cambió |
|---|---|---|
| 86 (nube) | ajustada | Una venta que está en un cierre parcial y en el final cuenta una sola vez para la comisión que faltó (idea de la 92) |
| 87 Maps no se abre solo, entregas de la vuelta anterior | **metida** | — |
| 88 caja de menos en vuelta 2, comisión doble, "¿solo abonó?" | **repetida** con 211-216 de buzon86 | No se metió. Su prueba se quedó, para comprobar que la 86 cubre sus casos |
| 89 ventanas con el diseño de la app | **ajustada** | Sin el texto "queda en…" de la 88. En las pruebas usa las ventanas del navegador |
| 90 mapas que se quedaban colgados | **metida** | — |
| 91 Google Maps en chico | **metida** | — |
| 92 recepción, foto con motivo | **ajustada** | Se quitó su arreglo de comisión y de arrastre (repetido con 86 y 97). **Error corregido:** si no había certeza usaba su propio cálculo y una caja faltante se quedaba sin anotar; ahora manda el cierre guardado |
| 93 avisos, venta que no se pierde, gasolina | **ajustada** | Se quitó la tarjeta que explicaba la diferencia Cuadre/Estadísticas (ya es una sola cuenta). Una venta que ya está en un cierre guardado o anulada no se vuelve a meter |
| 94 tutorial guiado | **ajustada** | Textos del Cuadre. No se abre solo en las pruebas |
| 95 primera vez y 2 semanas de colchón | **ajustada** | Los kilos por caja y el saldo del banco sí se usan en las cuentas. Se quitó la tara en kilos (nadie la usaba) y el bloqueo que dejaba al dueño sin poder ajustar. Una fecha loca del teléfono no cierra el colchón |
| 96 foto de regreso sincronizada | **ajustada** | Se quitó su arreglo de comisión (repetido con 97) |
| 97 corrección del arrastre de comisión | **ajustada** | Es el único arreglo del arrastre. Respeta el sueldo por viaje de la 109 |
| 98 fotos que se perdían, encuadre del mapa | **ajustada** | **Errores corregidos:** las fotos de un chofer podían pasar a otro; la foto de regreso se borraba al cargar más en ruta o al abrir la app con una foto ya tomada |
| 99 textos absurdos | **ajustada** | Los rangos como "10-15 min" ya no se confunden con negativos; los porcentajes negativos no se borran |
| 100 modo oscuro y textos partidos | **ajustada** | El mapa grande nativo solo se abre si hay llave de Google |
| 101 tarjetas blancas en oscuro | **ajustada** | Sin `content-visibility`: dejaba textos sin dibujar y la pantalla brincaba |
| 102 ventanita nativa del mapa | **ajustada** | **Error corregido:** se abría sin llave, con Google apagado en Ajustes y encima de la pantalla del PIN |
| 103 velocidad | **ajustada** | Guardar y subir a la nube se retrasan un poco, pero nunca se dejan de hacer. Sin `content-visibility` |
| 104 velocidad de Inicio | **ajustada** | La lista se reusa solo dentro del mismo dibujo (antes, 5 segundos: se veían pendientes ya atendidos) |
| 106 salida de otro día sin cerrar | **ajustada** | Solo la ruta del dueño se guarda sola; la de un chofer, cuando el dueño toca el botón (si no, podía quedar dos veces). Se quitó "Reparar las taras" (repetida con Descuadres). **Error corregido:** el mapa se quedaba encima al cambiar de pestaña |
| 107 pendientes por tramos, nombres claros | **ajustada** | Se conserva el nombre "Cuadre de hoy". "1 pendiente" en singular |
| **108 (nueva)** | ganancia única | Ver abajo |
| **109 (nueva)** | sueldo por viaje | Ver abajo |

## Ganancia: una sola cuenta
Ventas − costo de la fruta − gastos − sueldos − merma − desgaste, con desglose y sin porcentaje fijo. La misma cifra sale en Inicio, Cuadre y Estadísticas, por día, semana, mes y año.

**Cambio que se va a notar:** en Estadísticas los gastos fijos (renta, luz) ahora cuentan el día que se pagan, igual que en el Cuadre. Antes se repartían por día. Los números de Estadísticas de días pasados pueden verse distintos; no se borró ni se cambió ningún registro. La app de demostración se quedó como estaba.

## Sueldo por viaje
Se paga aparte (extra) por defecto. Se cambia en **Personal → Sueldos → "Cuando alguien va por la fruta"**. Los viajes ya guardados no cambian.

## Android
- `nativo/`: `MapaNativoActivity.java` y `VentanitaNativa.java` nuevas, `RutaNativa.java` actualizada. Son iguales a las que Pecas ya compiló.
- `.github/workflows/apk.yml`: copia las dos nuevas, agrega `play-services-maps:19.0.0`, registra la pantalla del mapa y deja la app siempre vertical.
- App real: sigue con su llave `MAPS_KEY`.
- App de pruebas: usa el secreto `MAPS_KEY_PRUEBAS` si existe. Si no, lleva la llave falsa y se ven los mapas de siempre.
- Se simuló el manifiesto en los 3 casos (real, pruebas con secreto, pruebas sin secreto) y queda bien. **No se armó ninguna APK con GitHub.**

### Le toca a Ricardo
1. Crear en GitHub el secreto **`MAPS_KEY_PRUEBAS`** con la llave de Google Maps de pruebas (Settings → Secrets and variables → Actions).
2. En Google Cloud, permitir en esa llave la app `com.rutafacil.pruebas` con la huella SHA-1 de la firma con que GitHub arma la APK de pruebas. Si no, el mapa sale en blanco.

## Pruebas
Corridas en la PC de Ricardo (Windows, Node 26), sobre la versión armada de esta rama.

- **396 pruebas: 391 sin fallas.** Son 2,869 comprobaciones bien y 5 con falla. Incluyen todas las `t86buzon87` a `t86buzon109` (no hay 105).
- **Las 5 que fallan también fallan igual en la 1.0.136** en esta PC; no vienen de la unión: `t13`, `t174`, `t53`, `t8`, `t86vjf` (una comprobación cada una).
- `t86buzon91` falló en la corrida completa porque la prueba fingía quedarse sin internet; ahora corta la conexión de verdad y pasa (3 de 3).
- `t122` a veces falla si la PC está muy cargada (un aviso retrasado cae a media prueba). Sola pasa 16 de 16.
- `comp-venta` (cada venta se guarda igual que antes): el dinero, las cajas y las deudas salen iguales. A veces marca "DISTINTO" porque un aviso trae la hora del reloj (22:32 contra 22:33) o porque los mismos datos quedan en otro orden; lo de la hora también sale al comparar la 1.0.136 contra sí misma.
- `comp-cajas`, `comp-sueldos`, `comp-cierre`, `comp-bodega`: los números no cambian; solo textos a propósito ("Ganancia de hoy", "De la fruta", "pendientes en total", "Recibir al chofer", el ajuste de sueldo por viaje).
- Velocidad de la cuenta de ganancia con 60 días de datos: 46 ms por dibujo (antes 42).

**Pruebas que ya venían mal en la versión de Pecas:** en su propia app fallaban 87, 88, 89, 91, 92, 93 y 96. Unas estaban mal escritas; otras mostraban errores que se corrigieron aquí.

**Pruebas que se cambiaron porque la app cambió a propósito:** `t21` (Maps ya no se abre solo), `t51` (la etiqueta PRUEBAS va abajo), `t73` y `t86pnd` ("Ver 20 más"), `tut` y `tut2` (prueban el recorrido de siempre; el guiado nuevo está en `t86buzon94`).

**Pruebas nuevas:** `t86buzon95`, `106`, `107`, `108` y `109`.

**No se pudieron correr:**
- `tvite`, completa: esta PC no tiene Vite instalado y la prueba no abre rutas de Windows. Con la ruta corregida pasan 9 y fallan 3, las que necesitan `vite build`.
- `t67` y `tk`: no cuentan, como siempre.
- Los demás `comp-*` (avisos, ajustes, estad, inicio, etc.) marcan diferencias de texto y no se revisaron una por una.
- Los arneses de Pecas pasan todos en su versión. En la unión, varios buscan funciones que se quitaron a propósito; las pruebas `t86buzon*` los sustituyen.
- Nada en celulares reales.

## Lo que falta
- Probar en los celulares reales: la ventanita del mapa (que no tape el PIN ni se quede encima al cambiar de pestaña), la cámara de la foto de regreso y el modo oscuro. Aquí solo se probó con un plugin de mentira.
- Armar la APK de pruebas con GitHub, ya con el secreto.
- Medir en un celular la velocidad de Inicio (capas 103, 104 y 108).
- Que Ricardo revise los números de Estadísticas contra el Cuadre con datos de verdad antes de publicar.
