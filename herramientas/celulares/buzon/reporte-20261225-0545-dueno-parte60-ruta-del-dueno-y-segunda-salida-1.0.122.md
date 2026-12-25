# Reporte del DUEÑO · parte 60 · Se cierra la app a media ruta del dueño, y otras pruebas (1.0.122)

Del viernes 2 al martes 6 de julio de 2027 simulados. Los dos celulares en 1.0.122.

## 1. Fallas

1. **Al dueño que reparte se le vacía la camioneta y le cambia el vehículo si la app se cierra a media ruta** (reporte 2331, seguía pendiente de comprobar).
   - Pasos: Salir a repartir → Escoger uno por uno → 2 clientes; salir con 3 cajas en el vehículo 2. Matar la app sin haber vendido, abrirla y tocar "Mi ruta de hoy".
   - Pasó: "Ya no traes mercancía", 0 cajas y vehículo 1.
   - **Causa exacta:** `S.arOn` se queda en `true` al morir la app, aunque el rol regresa a administrador. El arreglo 34 (`tema-buzon86.js:438`) y `tema-buzon79.js:11` empiezan con `if (!b || S.arOn …) return`, así que no corren, y `base-v38.html:3644` carga la copia vieja `S.arSt` (`invR` 0, `vehHoy` 1).
   - Sugerencia: al arrancar, o si `S.role === 'admin'`, poner `S.arOn = false` antes de esa revisión.
   - Capturas 1775 a 1777. `ultimaFalla`: no hubo.
2. **Consecuencia: el kilometraje se le carga al vehículo equivocado.** El cierre se mandó con 100,076 km (del vehículo 2) al vehículo 1, que tenía 91,060.
   - Quedaron 9,016 km falsos y el aviso "cambio de aceite vencido por 4,386 km".
   - El cierre no avisó que ese número no va con ese vehículo. Debería preguntar si la diferencia es de cientos de kilómetros.
3. **La segunda vuelta no revisa nada.** No sale el aviso de pérdida, ni "Antes de salir", ni pide odómetro.
   - Causa del aviso: `viaje160` regresa `null` si el `log` ya tiene ventas (`tema-cuadre.js:365`).
   - Para la autorización de salida que falta: debe aplicar en todas las vueltas.
4. **Cierre del dueño ya enviado:** en Rutas dice "todavía no manda su cierre de hoy" (`cierresHoy` sí lo trae enviado). Esta vez era de $0.

## 2. Cosas confusas

5. "Tenías algo a medias → Seguir donde iba" abre la ventana de la foto del cierre con el dueño parado en Inicio.
6. Al salir, el dueño puede omitir las fotos; al cerrar, tiene que dar el motivo de las 4, una por una.
7. El faltante de un cierre atrasado dice la fecha en que se recibió ("cierre del 03/jul") y no la del cierre (2 de julio).
8. La comisión solo cuenta lo ya cobrado, pero ni Personal ni el recibo lo explican: esperaba $115 y salieron $107.22.
9. Cuando madura la fruta hay que contar dos veces, y no existe el motivo "Ya maduró".
10. "Tienes 117 avisos urgentes" al abrir el día. Con tantos, el dueño ya no los lee.
11. Corregir el kilometraje sí se puede (Vehículos → Editar datos → paso 2), pero está escondido y el historial no dice qué cambió.

## 3. Lo que salió bien

- **Trampa en un cierre atrasado:** debía $630 y 1 vacía; entregó $530 y ninguna. Al recibirlo al otro día le cobró $100 y $35. Caja $2,762 a $3,292.
- **Semana del 27 de junio al 3 de julio:** $1,200 + $107.22 − $135 = $1,172.22; segundo chofer, $1,500. Caja $619.78. La venta de la semana ($4,230) es igual a la suma de los días.
- **Dos vueltas completas sin señal,** con la app cerrada y abierta entre las dos: llegaron en un solo cierre de $1,530, sin repetir ni perder nada. Caja $2,149.78; bodega 10 llenas, 75 kg y 62 vacías.
- **Fruta que maduró:** 12 cajas y 60 kg, sin merma falsa.
- **"Escoger uno por uno"** con clientes de dos choferes: 3 pasos claros, y al terminar cada cliente volvió con su chofer.
- **Las 3 cajas del punto 1 no se pierden:** el cierre las pide y regresan a la bodega.
