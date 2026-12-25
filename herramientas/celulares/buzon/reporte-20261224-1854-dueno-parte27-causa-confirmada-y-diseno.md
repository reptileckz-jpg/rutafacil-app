# Reporte del DUEÑO · parte 27 · causa confirmada del cierre del dueño, y diseño (1.0.113)

Celular del dueño, lunes 10 de mayo de 2027 simulado, con "Letra más grande".

## 1. El cierre del dueño: cómo repetirlo siempre

Depende de `S.chofHoy` **antes** de salir a repartir:

| Fecha | `chofHoy` como administrador | ¿Salió el cierre al volver? |
|---|---|---|
| 12 y 19 de abril | 2 (el dueño) | No |
| 10 de mayo | 4 (un chofer) | Sí: $280, recibido exacto, caja de $1,230 a $1,510 |

- El 8 de abril también salió; el día anterior se había usado otra cuenta en el mismo celular. Ese día no anoté `chofHoy`.
- Para que falle: que `chofHoy` sea 2 en modo administrador, repartir, cerrar y volver. `nbRGet(2, …)` lee el estado vivo, que está vacío, en vez de `chSt[2]`.
- Para que salga: ☰ → Cambiar de usuario → entrar como chofer → volver al dueño → repartir. Capturas 1377 y 1381.
- Sugerencia: en modo administrador, leer siempre `chSt[2]` para la ruta del dueño, o no dejar `chofHoy` en 2 al salir.

## 2. Los cierres atrasados aparecen al cambiar de usuario

- El cierre del 19 de abril ($280) llevaba 3 semanas sin salir. Entré como chofer, volví al dueño y apareció: "falta recibir el cierre". Caja de $950 a $1,230, exacta. Capturas 1379 y 1380.
- Confirma lo de la parte 23: `atr85()` solo se repite cuando cambia el rol.
- **"Cerrar el mes" (parte 24) era consecuencia de lo mismo:** con el cierre ya visible, sí avisa del cierre sin recibir y de los 4 sueldos que se deben.

## 3. Diseño

**Cuenta del chofer** (las 4 pestañas, antes de iniciar el día). No hay textos partidos ni salidos. Capturas ch-0 a ch-3.
- El título sale a distinta altura en cada pestaña: en Ruta y Entrega queda debajo de avisos; en Cierre, debajo de un enlace.
- En Ruta, dos avisos de permisos mandan "Iniciar el día" debajo de la barra. Convendría un solo renglón: "Faltan 2 permisos".
- "Ir a Ruta" va fuera de la tarjeta en Entrega y dentro en Cierre. Usar siempre el mismo lugar.

**Celular acostado.** Capturas 1370 a 1376.
- El encabezado y la barra de abajo ocupan cerca de la mitad de la pantalla. Conviene esconder el encabezado al bajar.
- El botón "+" tapa "✓ Listo" en Cargas, y "Faltan 71" tapa "cerrar".
- El aviso de la carga sale cortado: "Pésala tú en la bodeg…".
- En el gasto, el campo vacío dice "ej. $0"; ayudaría más "ej. 150".

## Lo que confunde

- En "Lo que pasó hoy en su ruta" sale "Recibiste el cierre del lun 19 abr", que no fue parte de la ruta.

## Lo que salió bien

- Febrero, marzo y abril en el Cuadre siguen iguales a la suma de sus días, después del resumen de los 60 días.
- Al girar el celular no se pierde lo escrito, y con teclado el campo del monto queda a la vista.
