# Chofer (S7) · 25 de enero (lunes) · INCOMPLETO · 1.0.103

Ricardo detuvo las pruebas. Ese día el chofer "faltó" y llegó tarde. Solo abrí la app: no salí a ruta. `ultimaFalla` no la revisé.

## (b) Errores

**1. GRAVÍSIMO · Me pasan 5 clientes y solo me salen 2**
- Pasos: el dueño marca que falté y pasa mis 3 clientes a Chofer Dos. Luego me regresa esos 3 y me pasa los 2 de Chofer Dos. Abro mi app.
- Sale la ventana "Te quitaron 3 clientes: Abarrotes Doña Chela, Frutería El Jarocho, Fonda La Tía Meche · lo lleva Beto Ramírez". Beto Ramírez soy yo.
- Mi ruta solo tiene Los Pinos y San Martín. En los datos (`rutaOv81`) los 5 están asignados a mí (`ch: 4`), pero `S.stops` solo trae 2.
- No se corrigió al esperar 12 segundos ni al cerrar y abrir la app. Esos 3 clientes se quedarían sin visita.
- Capturas 400, 401 y 402.

**2. Nada dice que estaba marcado como "faltó"**
- La app me deja empezar el día sin mencionarlo. Captura 400.

## Pendiente
- Qué ve el dueño en Rutas para esos 3 clientes.
- La ruta y el cierre del 25.
