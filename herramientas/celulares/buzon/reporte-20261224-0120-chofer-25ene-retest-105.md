# Chofer (S7) · 25 de enero · Primera prueba de la 1.0.105 · INCOMPLETO

Se detuvieron las pruebas antes de salir a ruta. `ultimaFalla` no la revisé. (D) = el dueño lo confirmó en su celular.

## Pasa
- **Clientes que se van y regresan (bloque 80 #6):** el dueño pasó Los Pinos a Chofer Dos y me lo regresó. Volvió a mi ruta, sin repetirse. Una vuelta completa.
- **Avisos en el celular correcto (80 #7):** me salió "Ya no visitas hoy: Los Pinos" al quitármelo y "Se agregó a tu ruta: Los Pinos" al regresármelo. Al dueño no le salió ninguno (D).

## Errores
**1. GRAVE · Los clientes que se perdieron antes de actualizar siguen perdidos (D)**
- Doña Chela, El Jarocho y La Tía Meche se perdieron con la 1.0.103 (ver el reporte 1648). Con la 1.0.105 mi ruta siguió con 2 de 5.
- En los datos (`rutaOv81`) son míos (`ch: 4`), pero no están en `S.stops`. Al dueño tampoco le salen en Rutas, así que no los puede mover. Hoy se quedarían sin visita.
- Hace falta algo que los recupere solo, o un aviso "clientes de hoy sin chofer". Captura 500.

**2. El aviso de cliente quitado dice mal quién lo lleva**
- El dueño pasa Los Pinos a Chofer Dos. Mi ventana dice "Ya no vayas con Mini Súper Los Pinos · lo lleva Beto Ramírez". Ese soy yo; debe decir Chofer Dos.
- Pasó 2 de 2 veces. A Chofer Dos sí le salió el nombre correcto cuando se lo quitaron.
- Capturas 501-aviso-ruta-12 y 503-otravez-16.

## Falta
- Salir a ruta, ver si los 3 clientes aparecen al iniciar, y el resto de la lista de los bloques 79 y 80.
