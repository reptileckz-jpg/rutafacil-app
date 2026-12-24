# Reporte del DUEÑO · URGENTE · cajas vacías inventadas por un viaje · 24 y 25 de enero · 1.0.103

Redmi (dueño), visto también en el S7. `ultimaFalla` vacía. Completa el reporte 1638.

## (a) Graves

### 1. GRAVÍSIMO: un viaje solo de macho crea 308 cajas vacías
1. Bodega con **12 vacías**. Armo un viaje solo de macho en el camión; el chofer lo hace y lo termina.
2. Las vacías pasan de 12 a **320** y las taras totales de 201 a **509**.
3. No queda ningún movimiento de cajas que lo explique, ni aviso.

- **Esperaba:** seguir con 12. Nadie subió, compró ni regresó cajas.
- **Causa probable:** el viaje guarda `S.vw.vacias = 320` (lo que le cabe al camión) sin enseñarlo, y al terminar las da por regresadas.

### 2. SERIO: corregirlas deja un número imposible
- Conté 12 en "Ajustar el conteo": "ajustadas −308". Luego el aviso dijo "sobran 291: la app cuenta 201, **deberían ser −90**". Captura dueno/281.
- Es la misma causa del punto 6 del reporte 1633: el ajuste por conteo suma lo mismo a los dos lados.
- "Lo de ahora está bien" sí lo arregla con un toque. Captura dueno/282.

### 3. SERIO: los 50 kg que faltaron en la carga quedan como merma
- Pesé 1,660 kg y la app esperaba 1,710. Guardó "Merma registrada: $548.65" sin preguntar el motivo ni ofrecer cargársela al chofer que trajo la carga el mismo día. Captura dueno/280.

### 4. SERIO: "Hoy no vino" no dice qué pasa con sus clientes
- Personal → Sueldos → chofer → "Hoy no vino": se guarda al primer toque. Tenía **3 clientes hoy** y la app no lo dice ni ofrece repartirlos. Captura dueno/283.
- **Esperaba:** "Tenía 3 clientes hoy. ¿Quién los visita?", con botón a Rutas.

## (b) Confuso

5. Al pasar esos 3 clientes a otro chofer, al **dueño** le sale "**Se agregó a tu ruta**: …". Ese mensaje es para el chofer. Captura dueno/285.
6. **12 ventanas seguidas** al abrir el lunes, varias de hace 4 días. Ninguna habla del viaje de ayer.

## Lo que sí funcionó
- Rutas → "Pasar todos" → otro chofer → "Solo hoy" → Confirmar: claro, dice cuántos y a quién, marca "Cambiado" y ofrece Deshacer. Capturas dueno/284 y 285.
- Los ajustes de bodega llegaron iguales a los otros celulares.
