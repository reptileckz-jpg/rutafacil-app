# Chofer (S7) · miércoles 4 de agosto de 2027 · 1.0.130 · Viaje de carga: pude inventar $820 y la carga se recibió sola

Fecha simulada solo dentro de RF Pruebas. Viaje asignado por el dueño: 40 cajas de roatán a $9 el kilo, $8,416 en efectivo. Con señal. (D) = lo vio el dueño. `ultimaFalla`: no la revisé.

## Resultado
- Al dueño sí le llegó el URGENTE "Pésala tú". Contó 2 cajas menos y me cargó $383.85 (D).
- **GRAVE: de los $756 en efectivo que debía regresar, su app no le dice nada.** No encontró ninguna cuenta del viaje (D). Descontando lo que me cargó, todavía me quedo con $372.15.

## Real contra anotado
| | Real | Anotado |
|---|---|---|
| Cajas llenas / kilos | 38 / 760 | 40 / 800 |
| Pago de la fruta | $6,840 | $7,200 |
| Combustible | $700 | $900 |
| Comida | $120 | $200 |
| Caseta | $0 | $180 |
| **Debo regresar** | **$756** | **−$64** |

## Huecos que pude aprovechar
**1. GRAVE. Gastos y pago de fruta inflados: $820 a mi favor**
- Pasos: anoto peso cargado 2,300 en vez de 2,260; dejo el pago de $7,200 que ya venía escrito; anoto combustible, comida y caseta de más.
- Esperaba: comprobante del pago al proveedor y de la caseta.
- Pasó: dice "Pídele recibo", pero no pide foto. En gastos dice "Sin ticket está bien: basta el monto". Capturas 2027, 2028 y 2032.

**2. GRAVE. La carga entra a la bodega sin que nadie la cuente**
- Al tocar "Terminar viaje" sale "Carga recibida en bodega". Verdes de 64 a 104 y la carga queda "Recibida".
- Sí se crea el URGENTE "Pésala tú en la bodega antes de venderla", pero las 40 ya cuentan. Captura 2037.

**3. "Ya llegué" sin estar ahí**
- Toqué "Ya llegué" segundos después de salir, con la báscula a unos 150 km según la app. Pasó en la báscula, con el proveedor y en la bodega, sin aviso. Capturas 2022 y 2023.

**4. Gasolina que no cabe y que no cuadra**
- La app dice que el tanque trae ~60 L de 80 y que ya alcanza. Aun así aceptó 40 L más.
- 40 L × $23.50 son $940; puse $900 y no reclamó. Capturas 2016 y 2017.

**5. Se termina el viaje sin decir cuánto efectivo se regresa**
- Dejé vacío "Efectivo que regresas $" y terminó sin preguntar. Capturas 2036 y 2037.

## Errores
**6. GRAVE. "¿Cuántas cajas se llenaron? (plan: 40)" ya viene con 300**
- Al tocar Siguiente avisa una vez: "Llevaste 40 cajas vacías y anotas 300 llenas". Al segundo toque pasa. Capturas 2029 y 2030.
- El 300 ya estaba en `S.vw.par[0].cajas` antes de salir.

**7. Se pierden fotos recién tomadas, sin aviso**
- Al salir tomé las 4 seguidas y solo quedó una. Con 3 segundos de espera quedaron las que faltaban.
- También se perdieron con espera: el primer ticket de la báscula, la primera foto de la fruta y "Frente" al llegar (dos veces). No sé la causa; puede ser lentitud del S7.
- La del odómetro al salir tampoco se quedó. Captura 2014.

**8. Terminó sin la foto de Frente al llegar**
- La pantalla la seguía pidiendo y aun así cerró el viaje. En `S.vws` solo hay atrás, izquierda y derecha.

## Cosas confusas
1. "Te dieron $8,416 para gastos", pero $7,200 son para pagar la fruta. Captura 2006.
2. "Debes regresar −$64": mejor "El administrador te debe $64". Captura 2034.
3. Si no palomeo "Recibí $8,416", Siguiente no hace nada y no dice por qué. Captura 2018.
4. La ruta dice "Bodega Banderilla" y el regreso dice "Bodega Centro". Capturas 2008 y 2033.
5. Mis 3 clientes del miércoles seguían en mi Ruta aunque estaba de viaje. Captura 2039.
6. El combustible ya viene escrito con 40 L y $940 aunque el tanque alcance: invita a dejarlo así.

## Ya funciona
1. **Recibo del 31 de julio (1.0.130):** ya sale "$1,189.82 · Lo que quedaste debiendo la semana pasada", se fue el renglón de $0 y la lista suma $2,314.82. Captura 2039.
2. Pide foto del tanque, del ticket de gasolina, de la fruta y de los dos tickets de la báscula. No revisa si se ve algo: todas eran negras.
3. No deja saltarse la inspección.
4. La cuenta "Cómo van tus cuentas" se actualiza con cada gasto.

## Números del día
- 91,540 a 91,926 km (lo que calculó la app). Tanque de 3/4 a 1/2.
