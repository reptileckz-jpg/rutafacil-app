# Chofer (S7) · 30 y 31 de enero · Repaso de la 1.0.107

(D) = el dueño lo confirmó en su celular.

## Sigue mal

**1. GRAVE · "Entrar como encargado" no hace nada**
- Menú ☰ > Entrar como encargado. La pantalla se vuelve a dibujar y sigo como chofer. Sin mensaje, sin error y `ultimaFalla` vacía. Capturas 740, 741.
- Pasó el 29 con la 1.0.106 y el 31 con la 1.0.107. El permiso sí me llegó: del 31 de enero al 1 de febrero, para recibir cierres.
- Si el dueño se va de vacaciones, el encargado no puede recibir los cierres.

**2. GRAVE · Al chofer todavía se le borra el día ya cerrado (ya estaba en su lista de pendientes)**
- Dejo mi app abierta en el 30, con el cierre recibido. El dueño pasa al 31.
- A los pocos segundos quedan 0 ventas, cierre sin enviar y los 3 clientes pendientes. El odómetro final sale 90,305 (cerré en 90,285) y el tanque, lleno (era 3/4). Captura 732.
- Entrega y Cierre lo frenan, pero "Iniciar reparto" sale prendido, con la inspección en "falta". No lo toqué. Un chofer podría creer que perdió su día y repetirlo. Captura 734.
- Al abrir la app en el 31, el día vuelve completo.

**3. El chofer no recibe aviso cuando le pagan**
- Me pagaron $0 por faltantes. Solo cambió "Acumulado semana" a $0; no hay aviso ni explicación del pago.

## Ya funciona
- **La caja del dueño ya no baja (D).** La revisó al entrar, a los 25 segundos y al minuto. Mi cierre siguió completo con él y no se lo pidió otra vez.
- **El chofer ya ve sus faltantes:** "Se te descuentan $860 · 1 faltante · toca para ver", con la fecha y la explicación. Capturas 730, 731.

## Falta repetir en la 1.0.107
Corregir y cerrar la app, transferencia que no llegó, venta doble al mismo cliente, otra vuelta, cierre negativo y el nombre correcto al quitar un cliente. Va el 1 de febrero.
