# Chofer Dos (Fold) · domingo 24 de enero simulado · 1.0.103

(D) = lo confirmó el dueño. (C1) = lo confirmó el Chofer 1. `ultimaFalla` vacía. Datos inventados. Día sin ruta: era domingo.

## (a) Urgente

**1. GRAVE · El cliente que quedó sin visitar se pierde (D, C1)**
- El 23 acepté el apoyo del Chofer 1 y le pasé San Martín. Él no lo visitó y al cerrar le salió: "Quedaron 1 cliente sin visitar: San Martín. Se agrega a la ruta de mañana".
- El 24 no le salió a **nadie**: ni a él, ni a mí (es cliente fijo mío), ni al dueño, que ve 0 clientes. No hubo aviso.
- Dónde mirar: `plan81` y `pendDe81` en `l81.js`. Los pendientes del chofer que apoyó no llegan al día siguiente.

**2. GRAVE · El PIN nuevo queda escrito en el historial**
- Ajustes → PIN para entrar → Cambiar. El historial guarda "PIN nuevo (4 números):" **con los números**, y lo ven el dueño y los choferes.
- Es la misma causa que la pista del PIN: se anota lo que se escribe en los campos. Ese registro debería saltarse todos los campos de PIN y contraseña.

**3. GRAVE · Cambiar el PIN no protege nada**
- No pide el PIN actual ni repetir el nuevo: quien agarre el celular abierto se lo cambia al chofer.
- Acepta **1234**, que al crear el PIN por primera vez sí está prohibido.

**4. Más daño de la segunda recepción (reporte 1626)**
- Mi día 23 quedó archivado con el conteo del Chofer 1: 5 cajas, 30 kg y 2 vacías. Yo regresé 1 caja, 10 kg y 4 vacías.
- Antes de recibirme, al dueño le decía "faltante de Chofer Dos $260", que era del Chofer 1 (D).

## (b) Errores y cosas confusas

5. **Sin clientes no lo dice.** El domingo la app me pide "Iniciar el día · escoge vehículo" como un día normal. Debería decir "Hoy no te toca ningún cliente".
6. **"Mañana te tocan también 3 clientes"** del día 22 sigue saliendo el 24, y ya no es cierto.
7. **Ajustes → Avisos:** "No están activos: este APK no trae Firebase". Un chofer no entiende esas palabras.
8. **Pantalla grande con "Letra más grande":** la barra de abajo tapa "Siguiente", y "Siguiente" tapa la opción de la Tornado.
9. **"Forma de la pantalla → Como teléfono"** no cambió nada al momento en el Fold abierto.
10. **PIN equivocado sin mensaje:** en los primeros 4 intentos solo se vacían los puntitos. Debería decir "PIN equivocado" y cuántos intentos quedan.
11. **"Reportar algo" no se ve en Inicio (D):** al dueño le llegó por dentro, pero en Inicio no lo encontró.

## Lo que pasó bien
- Al quinto PIN malo se bloquea cerca de 1 minuto, recargar la app no quita el bloqueo y al dueño le llega un aviso URGENTE (D).
- En cuanto el dueño asignó el Freightliner a un viaje, dejó de salir en mis vehículos.
- "Reportar algo al administrador" no deja mandar vacío y confirma que se envió.
- La semana nueva de sueldo empezó en $0.
- Entrega, Viaje y Cierre explican qué falta cuando no hay ruta.
