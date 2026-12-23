# URGENTE: el chofer no puede cerrar su día si canceló una entrega de $1,000 a $1,999 (S7, APK 1.0.86)

**Pasos:** guardar una entrega de $1,060, cancelarla con motivo, abrir Cierre y llenar el paso 1.

**Esperaba:** el botón "Siguiente". **Pasó:** no aparece; abajo solo queda espacio vacío. `fallas` = 0.

**Causa confirmada en pantalla y en el código:** `tema-cierre.js:46` hace `h.replace(/(…Cajas que salieron)/, x + '$1')`. La variable `x` trae el texto `$1,060`, y JavaScript toma ese `$1` como "pega el grupo 1". Eso rompe el HTML: todo lo que sigue, con el botón "Siguiente", queda dentro de la tarjeta "Entregas canceladas", que en el paso 1 está escondida (`wz-hide`).

**Sugerencia, sin probar:** usar una función como reemplazo, `h.replace(re, function (m, a) { return x + a; })`. Conviene buscar otros `replace` donde el texto nuevo lleve dinero; vi uno parecido en `tema-fichas.js:80`.

# Otro que también atora el cierre: "No pude tomarla" con el mismo motivo que ayer
En el paso 1 del cierre escogí "Está muy oscuro" para el odómetro; el día anterior usé el mismo motivo. La app lo borra y dice "Las que había eran de un cierre anterior" (2 de 2 veces). Con "No prende la cámara" sí se quedó. Parece que compara el dibujo de "Sin foto", que es idéntico, y lo toma por foto vieja (`fotosViejas139`).

# Gasto de combustible: total inflado
Con $24.50 por litro y 40 litros, se puede escribir un total de $2,000 (son $980). Se registra sin aviso y con una foto negra como ticket. El chofer se queda con $1,020. **GRAVE.**

# Arreglos de la 1.0.86 que ya comprobé
- **6, gasolina:** 300 litros con foto: "No caben 300 litros: el tanque es de 80 litros". Funciona.
- **7, odómetro:** en el cierre ya no se puede cambiar el de salida. Además avisa "52 km de más" cuando anoté 70 km en una ruta de 18. Funciona. No probé todavía el odómetro 99,999 al salir.
