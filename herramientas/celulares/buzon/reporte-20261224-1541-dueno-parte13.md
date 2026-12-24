# Reporte del DUEÑO · parte 13 · cierre atrasado (1.0.112)

Celular del dueño, jueves 25 y viernes 26 de marzo de 2027 simulados. 0 fallas en el estado de la app.

## 1. GRAVE: abrir un cierre atrasado y salirse sigue borrando fruta

El arreglo de 1.0.112 no cubre los cierres de otro día. Con esto se completa la falla 7 de la parte 11.

- Pantalla: Rutas → "Recibir su cierre" (cierre del jueves, abierto el viernes).
- Pasos: abrirlo y salirse tocando el menú de abajo (Bodega o Inicio). Repetir.
- Esperado: que la bodega no cambie hasta recibirlo.
- Pasó:

| Paso | Maduras | Vacías |
|---|---|---|
| Antes de abrir | 4 | 3 |
| Abrir y salir por el menú, 1ª vez | 2 | 2 |
| 2ª vez | 0 | 1 |
| 3ª vez abierto | −2 | 0 |
| Botón "Salir sin recibirlo" | −2 | 0 |
| Abrir otra vez | −4 | −1 |
| "Salir sin recibirlo" | −2 | 0 |
| Recibido con "Sí, llegó todo eso" | −2 | 0 |

- Al final debía quedar en 4 y 3. Faltan 6 cajas llenas y 3 vacías, y la ventana dijo "Todo cuadra ✓".
- El efectivo sí entró bien: $280 (caja de $822.04 a $1,102.04).
- El botón "Salir sin recibirlo" sí regresa las cajas; salirse por el menú de abajo no.
- Sugerencia: al cambiar de pestaña con un cierre atrasado abierto, hacer lo mismo que "Salir sin recibirlo". Mejor aún: no restar nada hasta confirmar.
- Capturas 1201 a 1208.

## 2. Causa confirmada de la parte 12 (efectivo del dueño que no se puede recibir)

Repetí la misma ruta, pero tocando "← Volver a administrador" antes de cambiar de día. Así sí se guardó en `atras93` y salió "Recibir su cierre". Si el dueño cierra la app dentro de su ruta, no se guarda y el dinero no se puede recibir.

## 3. Lo que confunde

- Al recibir la ruta del dueño salen 3 pendientes de fruta mala de otros choferes.
- También dice "Cambios de fruta a clientes: 4" y "Cargó más en bodega: 4 cajas · 10 kg". En esa ruta no hubo cambios ni otra carga.
- El cierre atrasado solo sale en Rutas; en Inicio no hay aviso.
