# Chofer (S7) · martes 29 de junio de 2027 · 1.0.121 · Aviso de salir a perder y venta mitad fiada

Fecha simulada solo dentro de RF Pruebas. Precio: $450 caja, $18 kilo. Una vuelta, honesta. (D) = lo vio el dueño. `ultimaFalla`: no la revisé.

## Resultado
- Cierre recibido exacto: $540, 5 kg y 1 vacía. Caja $1,802; bodega 3 llenas, 35 kg y 55 vacías (D).
- Al dueño le llegó URGENTE "salió con 1 caja: pérdida (−$194.70)" (D). A él sí le dice el monto; al chofer no.

## Errores y cosas confusas

**1. El aviso de pérdida parece no contar los kilos**
1. Cargué 1 caja y 10 kg.
2. Paso 7: "Esta salida deja pérdida. Con 1 caja esta vuelta no sale (para no perder hacen falta 4 cajas; para ganar algo, 6). Si sales así, al administrador le llega un aviso". Captura 1462.
3. Al iniciar lo repite, con "Aceptar = salgo así" y "Cancelar = cargo más". Acepté y me dejó salir. Captura 1463.
- El 19 de junio, con 2 cajas y 0 kg, pidió los mismos 4 y 6. El dueño confirmó que el cálculo no cuenta los kilos (D).
- No menciona los 10 kg ni dice cuánto dinero se pierde.

**2. Taras: dos mensajes que se contradicen**
- En Abarrotes Dona Chela, paso 3: "Te debe 2 taras desde hace 152 días. Ya pasaron 30 días: se descontaron de tu sueldo". Justo abajo: "Ya pasaron 25 días: cóbrale las taras ($35 cada una)".
- No he visto ese descuento en los recibos que revisé. Captura 1467.
- El dueño lo revisó: el descuento de $70 sí existe, es del 17 de mayo y ya se cobró (D). **Lo que falta:** que el mensaje diga la fecha y el monto ("se te descontaron $70 el 17 de mayo"), y que no pida cobrarlas como si nada hubiera pasado.

## Ya funciona
1. **Fiar a un cliente nuevo:** no deja, y lo explica: "El cliente es nuevo (de contado hasta 5 compras pagadas)". Por eso tampoco pude vender mitad y mitad. Captura 1466.
2. **Vender a un cliente que no toca hoy: sí se puede,** con "+ Pedido de un cliente". Lo agrega a la ruta de hoy con su precio y su cuenta. **Corrige mi punto 6 del reporte del 17 de junio**, donde dije que no se podía sin haber abierto ese botón. Capturas 1464, 1465.

## Números del día
- Subí 1 caja y 10 kg; vendí 1 caja en $450 y 5 kg en $90, de contado. Entregué $540, 5 kg y 1 vacía. 91,000 a 91,010 km. Tanque 3/4, sin gasolina.
- Anotado y real iguales. No debo nada.
