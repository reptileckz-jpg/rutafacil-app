# Reporte del DUEÑO · parte 47 · Pagos con poca caja, remate y finiquito (1.0.118)

Sábado 12 de junio de 2027 simulado. No encontré fallas de dinero nuevas en estos apartados.

## Probado y bien

- **Sueldo sin dinero** ($2,400, con $1,068.06 en caja y $169.46 en el banco): avisa que no alcanza la caja, ofrece transferencia y avisa que el banco quedaría en −$2,230.54. Al decir que no, nada cambia.
- **"Dinero del dueño":** renta de $1,500 con $1,068.06 en caja. Al arrepentirse, la caja regresa a $1,068.06 y vuelve a preguntar. Al pagarla queda en $0 y se anotan $431.94 que el negocio debe. Al anularla queda en $1,500, la renta vuelve a estar por pagar y la deuda con el dueño sigue.
- **Remate:** no deja vender 50 kg de un lote de 20. Con 20 kg a $8 entraron $160 y el macho bajó de 120 a 100 kg.
- **Finiquito con dos semanas debidas:** $2,400 + $1,161.43 de vacaciones = $3,561.43, igual a mi cálculo.

## Cosas confusas para el dueño

1. **Finiquito:** al empleado ya se le había pagado $2,564.38 de aguinaldo y a esa fecha le tocan $1,141.29. No dice que se le pagaron $1,423.09 de más; solo "Aguinaldo proporcional (0 días) $0". También dice "Lo que falta de su semana" cuando son dos (captura 1668).
2. **Remate:** al escribir los kilos y el precio, "Entra a la caja" se queda en $0, o en el total anterior, hasta tocar Siguiente. "✓ Guardado" sale antes de guardar (captura 1665).
3. **"Dinero del dueño":** la pregunta "¿Estás seguro?" dice "salen de la caja (hay $1,068.06)" y no menciona los $431.94 que pone el dueño (captura 1658).
4. **"Faltan 34 taras":** enseña unos 40 movimientos desde enero, sin decir cuál lo causó ni qué hacer. También dice que la ruta del dueño del 20 de mayo "NO se ha recibido", y en Inicio no hay ningún cierre pendiente (captura 1662).
5. **"Lo que va a salir" → Renta:** abre Gastos, pero la renta queda abajo, debajo de los pendientes (captura 1655).
