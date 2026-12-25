# Reporte del DUEÑO · parte 17 · ruta del dueño, finiquito y diseño (1.0.113)

Celular del dueño, lunes 5 y martes 6 de abril de 2027 simulados, con "Letra más grande". 0 fallas en el estado de la app.

## Errores, del más grave al menos grave

1. **El efectivo del dueño que sale a repartir sigue sin poder recibirse al otro día (repetido desde cero).**
   - Pasos: lunes, el dueño sale a repartir, vende 1 caja ($280), manda su cierre y cierra la app sin tocar "Volver a administrador". Martes, abre la app.
   - Esperado: "Recibir su cierre" en Rutas y un aviso.
   - Pasó: nada en Rutas ni en avisos, pero el Cuadre dice que debe $280 y recibió $0. La fruta y la caja vacía sí regresaron solas.
   - Causa comprobada (2 de 2): el rescate ya se dio por hecho (`S.atrC85` = "2027-04-06admin") y la lista está vacía. Al quitar esa marca y pintar otra vez, sale enseguida y se recibe exacto. Parece que corre antes de que terminen de bajar los datos. Capturas 1283 a 1286.
2. **Al entregar propone más fruta de la que se trae.** Cargué las 3 cajas que sugirió la app y la entrega propuso 4 cajas más macho, $1,660, con el letrero rojo "Solo traes 3 cajas". Debería proponer como máximo lo que trae. Captura 1278.

## Textos y botones mal hechos en las pantallas de reparto

1. **Barra azul "Estás repartiendo":** queda en 3 renglones, con el camión en medio, en todas las pantallas. Captura 1282.
2. **Entrega:** la barra "A cobrar" y la flecha redonda tapan el siguiente renglón, y los dos avisos rojos quedan encimados con la línea. Captura 1278.
3. **Rutas:** si el nombre de un chofer empieza con un emoji, sus iniciales salen con un rombo y "?". Captura 1270.
4. **Cierre, paso 1:** "Escribe lo que marca el tablero" sale dos veces seguidas y la ayuda del cuadro se corta en "Lo que marca". Captura 1282.
5. **Botones − y +:** miden 38 × 38 px; son chicos para usarlos en la calle.
6. **Rutas:** "Hoy domingo" queda en 2 renglones.

Sin textos partidos ni salidos en: Gasto de la ruta, Viaje, proveedor y alta de cliente. Esto se vio con el dueño repartiendo, no con la cuenta del chofer.

## Lo que confunde

- Al dueño que reparte le dice que las taras "se descontaron de tu sueldo" y que "le avise al administrador", que es él mismo.
- Un finiquito ya pagado sigue diciendo "Vacaciones pendientes y proporcionales $862.50".
- El martes sigue un aviso que dice que un chofer "empezó su cierre 2 de hoy"; ese día no salió nadie.

## Lo que salió bien

- La salida avisa que con 3 cajas la vuelta va con pérdida.
- Salirse de una entrega a medias pregunta si guardar, borrar o seguir.
- Finiquito de un empleado con aguinaldo ya pagado en parte: $500 + $245.40 + $862.50 = $1,607.90, exacto. Ya no deja pagar el aguinaldo dos veces.
- Respaldo y restaurar: caja, banco, bodega, gastos, rutas y sueldos quedaron iguales.
