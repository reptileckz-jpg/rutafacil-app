# Reporte del DUEÑO · parte 66 · jueves 15 de julio simulado · 1.0.124

## 1. Fallas, de la más grave a la menos grave

1. **El aviso de pérdida de la segunda vuelta nunca corre: causa confirmada en pantalla** (corrige la "causa probable" de la parte 65).
   - Botones reales del chofer después de mandar su cierre: "¿Surgió un imprevisto? Ver opciones extra" > "Iniciar otra vuelta" (`data-act="seguir"`) > "¿Cuánto cargaste?" (`cxR`, foto `cxF`) > "Guardar lo que cargué" (`cxsave`) y ya está en ruta.
   - `sviniciar`, donde está puesto el aviso (`tema-buzon86.js:1100`), no aparece en ese camino. `iniciar` tampoco.
   - "Cargar más mercancía" usa el mismo `seguir`, así que tampoco avisa.
   - Se probó 3 días seguidos con 1 caja: ni ventana al chofer ni URGENTE al dueño.
   - Sugerencia: revisar en `cxsave`, contando lo que ya trae más lo que sube.
2. **Un cliente marcado "Cerrado" no pasa a la ruta de mañana.**
   - Pasos: miércoles 14, segunda vuelta, marcar "Cerrado" a una clienta de lunes, miércoles y viernes. La app dice "Pasa a tu ruta de mañana" y "Al enviar el cierre se agregan primero a la ruta de mañana".
   - Esperado: que salga primero el jueves 15. Pasó: no le salió al chofer y el dueño no recibió aviso de que quedó sin visitar.
   - Ya se había visto en otra ocasión; una vez sí funcionó, con una sola vuelta. **Causa sin confirmar:** falta ver si depende de la segunda vuelta. Se prueba el viernes 16.

`ultimaFalla`: no hubo en ninguna.

## 2. Lo que salió bien

- **Cierre del 15:** $1,550 = $1,350 de ventas de contado + $200 de abono. Caja de $8,230.45 a $9,780.45; bodega 8 cajas, 30 kg y 95 vacías.
- **Fiado:** la caja de $450 quedó en la deuda de la clienta y no en el efectivo.
- **Aviso de la primera vuelta:** con 3 cajas, pérdida de $62.42, y llegó el URGENTE.
- **Sueldo atrasado de 6 semanas:** $9,000 menos $2,500 de adelanto y $1,000 que venía arrastrando = $5,500. La caja bajó exacto a $4,280.45.
