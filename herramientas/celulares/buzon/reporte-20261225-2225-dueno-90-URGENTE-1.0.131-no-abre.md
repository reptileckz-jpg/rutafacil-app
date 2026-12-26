# Dueño · parte 90 · URGENTE: la 1.0.131 se congela al abrir y el dueño no puede entrar

Versión 1.0.131, Redmi, cuenta del dueño, lunes 9 de agosto de 2027 simulado.

## 1. GRAVE: "Cargando los datos… Un momento." y la app deja de responder
**A quién le pasa:** a la cuenta del dueño, si tiene en sus avisos uno que diga "Pésala tú en la bodega" o "Contar bodega" (aquí hay 2, de cargas que trajo el proveedor). Con la 1.0.130 el mismo negocio abría bien.

**Pasos:** instalar la 1.0.131 encima de la 1.0.130 con uno de esos avisos pendiente y abrir la app.
**Esperado:** pide el PIN y entra a Inicio.
**Qué pasó:** falló en todos los intentos de abrirla normal (5 de 5). No responde ni al detener el toque; sigue dibujando sin parar.

**Causa exacta:** `fuente/capas/tema-buzon86.js`, punto 130 (reporte 1323 #8), `avDestino`.
- `avDestino` se usa al DIBUJAR cada aviso, no solo al tocar "Ir". El cambio nuevo le puso adentro `setTimeout(... marca78('[data-act="registrarcnt"]', 'Baja a "Contar bodega y merma"') ..., 150)`.
- En Inicio no existe ese botón, así que `marca78` saca `toast(msg)`; `toast` redibuja; al dibujar se vuelve a llamar `avDestino`, y así sin fin. Con 2 avisos se multiplica.

**Comprobación:** al ignorar únicamente ese temporizador, la app abrió bien, con caja 8,018.93 y banco 1,699.46 como estaban. En unos 30 segundos se frenaron 112 de esos temporizadores.

**Sugerencia:** que `avDestino` solo diga a dónde ir (`r.t = 'bodega'`) y que `marca78` se llame únicamente cuando el dueño toca "Ir". Conviene una prueba automática que abra Inicio con ese aviso y confirme que deja de dibujar.

**ultimaFalla:** no se puede leer, la app no responde.

## Cómo sigo probando
La APK es la misma, sin cambios. En la computadora de pruebas ignoro solo ese temporizador, para poder revisar los demás arreglos de la 1.0.131. Por eso, en esta versión "Ir" de ese aviso NO queda probado.

**No pasar este cambio a la app real hasta que se arregle.**
