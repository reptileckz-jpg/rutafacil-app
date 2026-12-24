# Reporte del DUEÑO · URGENTE · clientes que regresan a su chofer se pierden · 25 de enero · 1.0.103

Redmi (dueño), S7 (chofer 1) y Z Fold (chofer 2). `ultimaFalla` vacía.

## (a) Graves

### 1. GRAVÍSIMO: el dueño ve 5 clientes con el chofer, pero él solo ve 2
1. El chofer 1 falta. Tiene 3 clientes el lunes; el chofer 2 tiene 2.
2. Rutas → "Pasar todos" los del chofer 1 al chofer 2 → "Solo hoy". El chofer 2 ve 5. Bien.
3. El chofer 2 ya no puede salir y el 1 llega tarde. "Pasar todos" los 5 al chofer 1 → "Solo hoy".
4. **Dueño:** 5 clientes con el chofer 1. Captura dueno/293.
5. **Chofer 1:** abre su app y ve solo **2**. Además le sale "**Te quitaron 3 clientes** … lo lleva" y **su propio nombre**.

- **Qué pasó:** los 3 que eran suyos, se fueron y regresaron **no los visita nadie**, y el dueño cree que sí.
- **Por dentro:** `rutaOv81['2027-01-25']` manda 11, 12, 13, 14 y 16 al chofer 4, pero `nbRGet(4,'stops')` = 14 y 16, y `nbRGet(7,'stops')` está vacío.
- **Pista:** parece que el "te lo quitaron" del primer cambio se aplica después del regreso, cuando el chofer abre por primera vez en el día.
- El S7 estuvo cerrado durante los dos cambios.

### 2. SERIO: los avisos de cambio de ruta le llegan al dueño
- Al pasar clientes al chofer 2: "**Se agregó a tu ruta**: …". Al regresarlos: "**Ya no visitas hoy**: …". Los dos salieron en el celular del **dueño**, que hoy no reparte.
- El chofer 2 recibió 3 clientes **sin ningún aviso**.

### 3. SERIO: no avisa a quién le estás pasando clientes
- El chofer 1 estaba marcado "Hoy no vino" y la pantalla lo ofrece igual, sin decirlo. A él tampoco se le dice.
- Tampoco dice que el chofer 2 ya iba en el paso 5 de 7 de su salida.

### 4. SERIO: pago a proveedor a medias, abierto tres días
- El viernes dejé un pago sin confirmar. El lunes, la misma carga abre en "paso 3 de 3 · Pagarle **$4,040.43** · **Confirmar pago**", junto a "✓ Pago de $500 registrado". Un toque sin querer lo liquida. Captura dueno/287.

## (b) Confuso

5. Tres clientes dicen "Cambiado · **va en camino**" con el chofer "**Sin salir**". Captura dueno/293.
6. Simulador, paso 10: "Sugerido **$26,489.57**" para un viaje de unos $20,000. No explica que suma deuda pasada, ni avisa que no alcanza con la caja en −$3,940. Captura dueno/298.
7. Simulador, paso 9: el error "Escribe día" ya sale al abrir. En el paso 3 dice "Escribe vehículo", pero se escoge de una lista.

## Lo que sí funcionó
- **Simulador, exacto a mano:** 100 cajas de 20.5 kg a $9 = $18,450; 107 km a 4 km/L y $26 = $695.50; gastos $1,645.50; caja a $200.96; con 3 % de merma vende $25,220 y deja **$5,124.50**. Captura dueno/297.
- No deja seguir sin contestar y dice qué falta.

## Corrección al punto 6
Al tocar "Siguiente", el simulador **sí** frena: "En caja solo hay −$3,940. Baja el efectivo" (captura dueno/299). Eso funciona bien. Queda por mejorar que el sugerido explique que suma deuda pasada, y que "**Armar viaje**" tenga la misma protección: ahí sí dejó asignar un viaje con la caja negativa.
