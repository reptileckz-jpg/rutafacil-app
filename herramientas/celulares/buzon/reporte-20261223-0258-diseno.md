# Petición de Ricardo · Un solo diseño en toda la app, como en Inicio

Ricardo pidió (23 dic 2026): "quiero un esquema de diseño consistente en toda la app, así como en el inicio".
Inicio es la referencia. Medí las 6 pestañas del dueño en el celular (app 1.0.84). Faltan las pantallas internas, las ventanas y todo el lado del repartidor; las agrego en los siguientes reportes.

## Qué cambia hoy de una pantalla a otra

| Parte | Inicio | Las demás |
|---|---|---|
| Esquinas de botones | 15 px | Rutas 16, 11 y 12 · Clientes 12, 11 y 16 · Bodega 999, 16 y 10 · Cargas 16 · Más 24 y 18 |
| Color del texto | `rgb(22,32,15)` y `rgb(70,82,62)` | Igual, menos **Más**, que usa sobre todo azul gris: `rgb(15,23,42)` y `rgb(100,116,139)` |
| Relleno de tarjetas | 16 px casi siempre | Rutas 12/14 · Clientes 10/12 y 4/10 · Bodega 14/16 · Cargas 14/16, 10/16 y 4/14 |
| Título de la pantalla | No tiene | 26 px en las demás; "Centro de Control" es de 25 px y el único con letrero verde arriba |
| Esquinas de tarjetas | 24 px | Casi igual: 24 px, con algunas de 20 en Inicio y Bodega |

## Lo que se nota a simple vista
1. **Más parece otra app:** otros grises, otro tipo de título y mosaicos con iconos de colores.
2. **Iconos de dos estilos mezclados:** emojis (💰 🔎 📥 🧮) junto a iconos de línea. En Más, "Mi sueldo" usa emoji y sus vecinos no.
3. **Verde de dos formas:** botones con degradado y opciones escogidas en verde plano.
4. **Franja oscura con naranja** de "Datos que faltan" en Cargas: no se parece a nada más.
5. **Filtros distintos para lo mismo:** cuadros con número en Clientes, píldoras en Bodega, pestañas en Rutas.
6. **Campos con dos fondos:** el buscador de Clientes es verdoso con borde grueso; el de Más es blanco con borde fino.
7. **Muchos tamaños de letra:** Inicio usa al menos 9, con pasos de medio punto (12.5, 15.5). Rutas baja hasta 9 px. Para un dueño de 50 años, menos de 14 cuesta leer.
8. **Botones flotantes que tapan datos:** la flecha de bajar cubre "20 cajas" en Bodega, y el "+" cubre texto en Inicio.

## Propuesta (falta que Ricardo la apruebe)
- **Colores:** un solo juego de texto, fondo, verde, rojo y ámbar. Más usa los mismos.
- **Letra:** 5 tamaños: 26 título, 18 subtítulo, 16 texto, 14 apoyo y 24 para cifras. Nada menor de 14.
- **Botones:** 3 tipos (principal verde, secundario blanco, peligro rojo), esquinas de 15 px y 48 px de alto mínimo.
- **Tarjetas:** esquinas de 24 px, relleno de 16 px y la misma sombra y separación.
- **Filtros y pestañas:** un solo estilo para cada uno.
- **Iconos:** todos de línea.
- **Encabezado:** el mismo en las 6 pestañas, también en Inicio.
- **Ventanas y asistentes:** mismo título, misma "×" y mismos lugares para "Atrás" y "Siguiente".

Sugiero definirlo una sola vez (variables y clases compartidas) y pasar pantalla por pantalla, no agregar otra capa de parches encima.

## Orden sugerido
Primero los bloqueos de los reportes anteriores (vehículos que no salen a ruta, rutas vacías, precio que vuelve a $0). El diseño, después.
