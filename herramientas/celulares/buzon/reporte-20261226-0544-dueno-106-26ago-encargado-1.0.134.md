# Dueño, parte 106 · jueves 26 de agosto simulado · 1.0.134 · Me voy de vacaciones

El dueño se fue 2 días y dejó de encargado al chofer, con un solo permiso ("Recibir los cierres") y $500 en efectivo.

## Graves
1. **El encargado le baja el límite de crédito a un cliente sin querer, y sin permiso de fiar.**
   - Pasos: cliente con excepción de $600 que el buró rebajó a $200. El encargado abre "Editar datos", toca Guardar (la app lo rechaza) y toca Guardar otra vez: "Datos guardados". La excepción pasó de 600 a 200 y el límite de 200 a **67**.
   - Lo vimos escribiendo 5,000. Por el código, pasaría igual corrigiendo solo el teléfono (esto último no lo probamos).
   - **Causa:** `tema-buzon86.js:213-214` compara `S.ce.lim` (que `l19.js:25` llena con `limBase`, 600) contra `cy.lim` (el rebajado, 200). El rechazo deja `e9.lim = 200`; el segundo Guardar ya es "igual", pasa, y `l19.js:23-24` lo graba como `limMan`.
   - **Arreglo sugerido:** comparar contra `limBase(cy)` y dejar ese valor; sin permiso, no tocar `limMan`.
   - Al dueño no le llegó aviso; el historial solo dice "Cambió los datos".
2. **El encargado ve de más**, con solo "Recibir los cierres": cuánto cuesta y cuánto se gana por caja, cargas con su costo, lo que se debe a proveedores, el efectivo en caja, y préstamos y créditos del dueño en Vehículos.
3. **Los avisos urgentes del dueño le llegan al encargado, también los que hablan de él**, y puede posponerlos. Al dueño le siguen saliendo (bien), pero mientras tanto quien los atiende es el mismo que revisan.

## Confuso
4. **Los $500 que le dejas no aparecen.** El encargado no los ve en ninguna pantalla y sus gastos solo ofrecen "Efectivo de caja". Falta "De lo que me dejaron".
5. **Nadie le avisa que ya es encargado.** Con la jornada cerrada no sale nada; tiene que encontrar menú → "Entrar como encargado".
6. **"Ir" del aviso de un gasto abre Gastos fijos**, donde ese gasto no está. Hay que cambiar de pestaña y filtrar. Capturas 2265 a 2267.
7. **Anular el gasto no quita su aviso** "Revisa que sea real".
8. El encargado puede registrar gastos aunque el asistente no menciona ese permiso. Decirlo en el paso 3.
9. Inicio: "Precio de hoy · desde 2027-08-18". Debería decir "desde el miércoles 18 de agosto".

## Bien
- ✅ Asistente "Me voy de vacaciones": 6 pasos cortos, un solo permiso marcado al inicio, resumen y confirmación. **Buen modelo para las demás pantallas.** Capturas 2253 a 2258.
- ✅ Personal, Estadísticas y Cuadre: "Eso solo lo ve el dueño".
- ✅ Gastos del encargado sin foto: dos avisos URGENTE y la caja bajó exacto.
- ✅ Al anular un gasto del encargado pregunta "¿Ya te regresó ese dinero?". Capturas 2268 y 2269. (Solo probé contestar que sí.)
- ✅ Recepción: 1,350; caja 12,846.15; neto −523.70.

ultimaFalla: ninguna.
