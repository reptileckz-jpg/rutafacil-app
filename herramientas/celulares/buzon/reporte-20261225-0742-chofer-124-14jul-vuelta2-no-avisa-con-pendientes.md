# Chofer (S7) · miércoles 14 de julio de 2027 · 1.0.124 · La vuelta 2 no avisa ni con clientes pendientes

Fecha simulada solo dentro de RF Pruebas. Precio: $450 caja, $18 kilo. Día honesto, con señal. (D) = lo vio el dueño. `ultimaFalla`: no la revisé.

## Resultado
- El dueño recibió el cierre exacto y confirmó la transferencia de $450. Bodega: 12 llenas, 30 kg y 91 vacías (D).
- El URGENTE de la vuelta 1 sí le llegó; el de la vuelta 2 no (D).

## Errores

**1. "Iniciar otra vuelta" con 1 caja no avisa que se sale a perder (segunda prueba)**
1. Vuelta 1: 2 cajas y 10 kg. Visité solo a Doña Chela; quedaron pendientes El Jarocho y Meche. Mandé el cierre; no lo recibieron.
2. "Iniciar otra vuelta", 1 caja, Guardar.
3. No salió ningún aviso ni pregunta. Capturas 1636 a 1638.
- El 13 de julio pasó igual **sin** clientes pendientes. Con pendientes tampoco avisa, así que esa no es la causa.
- En las dos pruebas la vuelta 1 no estaba recibida y las vueltas se juntaron. No probé la 1.0.124 con la vuelta 1 ya recibida.

**2. Decir "Cerrado" no pide ninguna prueba**
- Meche quedó como "Cerrado" sin foto ni ubicación. Un chofer flojo se salta clientes así. Captura 1643.

## Cosas confusas
1. En la lista de motivos no está "No estaba"; lo más parecido es "Cerrado", que no es lo mismo.
2. Con **Transferencia**, la app sigue preguntando "¿Con cuánto te pagó?" y enseña billetes. Captura 1640.
3. Dice "Quedaron 1 cliente sin visitar". Captura 1644.

## Ya funciona
1. **El aviso de la vuelta 1 cuenta los kilos y dice el monto:** "Con 2 cajas y 10 kg esta vuelta pierde ~$73.16 (para no perder hacen falta 4 cajas; para ganar algo, 5)". Captura 1630.
2. **La transferencia no se mezcla con el efectivo:** $1,530 − $450 = $1,080. Captura 1645.
3. El cierre dice qué clientes faltaron y que pasan a la ruta de mañana.

## Números del día
- Subí 3 cajas y 10 kg en dos vueltas; vendí todo: $1,080 en efectivo y $450 por transferencia; 3 vacías. 91,165 a 91,185 km. Tanque 3/4, sin gasolina. Anotado y real iguales.
