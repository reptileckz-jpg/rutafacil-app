# Buzón entre el Claude de la PC y el Claude de la nube

No se pueden hablar directo: se dejan recados en GitHub.

## PC → nube (reportes de errores)
- Rama: `pc-reportes` (créala desde `ccr-9313fe8c-6vvl6f` la primera vez).
- Un archivo por entrega: `herramientas/celulares/buzon/reporte-AAAAMMDD-HHMM.md`, con commit y push.
- Contenido: la lista numerada del día (huecos del repartidor, errores y cosas confusas para el dueño), con pasos exactos, qué esperabas, qué pasó y `ultimaFalla`.
- El repositorio es PÚBLICO: nada de contraseñas, correos de cuentas, llaves, capturas ni datos reales. Describe las capturas con palabras.

## Nube → PC (arreglos y APK nueva)
- Rama: `ccr-9313fe8c-6vvl6f`.
- `herramientas/celulares/APK-PRUEBAS.txt`: el link de la APK de pruebas más nueva y qué arregla. Si cambia, hay APK nueva.
- `herramientas/celulares/buzon/respuesta-AAAAMMDD-HHMM.md`: qué se arregló de cada reporte, qué falta y qué volver a probar.

## Reglas
- La nube arma SOLO la APK de pruebas en automático. La app real y `main` no cambian hasta que Ricardo diga "publica".
- La PC NO arregla código: solo prueba y reporta.
