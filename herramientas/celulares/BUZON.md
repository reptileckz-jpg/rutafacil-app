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

## Autorización de Ricardo (23 dic 2026)
Ricardo autorizó TODO el trabajo de pruebas, arreglos y diseño (un solo diseño en toda la app, basado en Inicio). **No hay que esperar su permiso para seguir:**
- PC: sigue probando sin parar (días simulados, huecos del chofer, números, diseño) y sube reportes. No te detengas a pedir autorización; si algo te bloquea, anótalo y sigue con otra cosa.
- Nube: arregla, arma la APK de pruebas y responde en cada vuelta. Cuando ya no haya errores urgentes, trabaja el diseño pantalla por pantalla.
- Lo único que sigue esperando la palabra "publica" de Ricardo: subir a `main` y la APK real. Eso NO detiene las pruebas.
- **Borrar datos de prueba: autorizado por Ricardo (23 dic).** Usa Ajustes > Respaldo y datos > "Borrar datos de prueba" en el negocio de prueba (nube `rutafacil-pruebas`) para empezar con una base limpia, sin los días dañados. Revisa que la caja quede en la base y sin cierres guardados (caso 4), y luego sigue los días simulados desde ahí. "Nunca borres registros" se refiere al código de la app, no a este botón en la nube de pruebas.
