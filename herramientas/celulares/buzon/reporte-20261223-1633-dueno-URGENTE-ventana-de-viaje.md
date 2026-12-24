# Reporte del DUEÑO · URGENTE · 24 de enero · viaje asignado a un chofer · 1.0.103

Redmi, administrador. `ultimaFalla` vacía. El viaje sigue en curso.

## (a) Graves

### 1. GRAVE: la ventana "Viaje de carga" se abre sola y tapa todo
1. Asigno un viaje de carga a un chofer.
2. Sigo con otra cosa: precio, pedidos, clientes. De pronto se abre la ventana del viaje encima.
3. Toco "Cerrar" y no toco nada más. **Unos 20 segundos después se abre otra vez.**

Mientras dura el viaje, el dueño casi no puede usar su app. Causa probable: `S.vw.open = true` viaja en los datos compartidos con el celular del chofer. Capturas dueno/265 y 269.

### 2. GRAVE: "Efectivo que lleva el chofer" no suma el dinero de la fruta
- 1,000 kg a $10 = **$10,000**. La pantalla dice "**Súmale la fruta** al efectivo que le das" y, abajo, "La fruta **se la pagas tú**".
- No lo suma, no avisa, y el resumen solo dice "Efectivo para gastos $400". Al chofer también le sale solo "Te dieron $400 para gastos", sin decirle que él paga la fruta.
- **Esperaba:** "Le das $10,400: $10,000 de fruta y $400 de gastos", y revisar si alcanza la caja (estaba en −$3,540). Capturas dueno/261 y 262.

### 3. SERIO: cliente sin visitar que se pierde
- La app le prometió al chofer que el cliente pendiente "se agrega primero a la ruta de mañana". Al otro día **no le salió a ningún chofer ni al dueño**, que ve "0 clientes hoy". Captura dueno/253.

### 4. SERIO: al chofer no le avisa que le asignaron un viaje
- Estaba en Ruta y nada cambió. Lo vio solo porque entró a Viaje.

## (b) Confuso

5. **"¿Qué vas a cargar?"** abre con Roatán y Macho ya marcados. Tocas "Macho" y en realidad lo **quitas**: sigues con Roatán sin darte cuenta. Capturas dueno/255 a 257.
6. El aviso de taras dice "Cuéntalas en Bodega → Taras". Conté 12 (la app decía 4), "ajustadas +8", y **siguen faltando 17**: suma lo mismo a los dos lados. Capturas dueno/250 a 252.
7. Clientes que compraron ayer dicen "**Sin historial**"; en la misma ficha, "Última compra: ayer". Captura dueno/267.
8. "Contar bodega" dice "la diferencia se registra como merma", y arriba, en arranque, "no es merma". También usa "amarillas" y "maduras" para lo mismo. Captura dueno/249.
9. El viaje que nadie ha empezado dice "Esperando que salga" y, abajo, "Ya empezó, por eso no se cancela". En su ventana sí hay "Cancelar viaje". Captura dueno/263.
10. El plan dice "Sale 5:00" cuando ya son las 7:10, "~0 km" a un proveedor al que tarda 2.5 horas, y nombra la bodega con un pueblo que yo no puse. Captura dueno/262.
11. "+" → "Anotar un pedido" solo abre la lista de clientes, sin decir qué sigue. Captura dueno/266.
12. Un cliente con deuda de $220 tiene dos avisos urgentes: el nuevo y el viejo de $320.
13. El Cuadre dice "Los choferes debían entregar **$180**": suma $500 de uno y −$320 del otro. Debe separarlos. Captura dueno/247.

## Lo que sí funcionó
- **Cambio de día con dos choferes:** ventas, caja, deudas, faltantes y bodega iguales al día siguiente.
- **Cuadre final del 23:** neto y desglose de cada chofer, exactos.
- El vehículo asignado al viaje ya no se le ofrece al otro chofer.
- El plan del viaje recuerda el precio pasado, el espacio del camión y los horarios.
- Precio del día con un solo toque.
