# Chofer (S7) · lunes 28 de junio de 2027 · 1.0.121 · Pagos mezclados: contado, fiado, transferencia y abono

Fecha simulada solo dentro de RF Pruebas. Precio: $450 caja, $18 kilo. Una vuelta, honesta. (D) = lo vio el dueño. `ultimaFalla`: no la revisé.

## Resultado
- El dueño recibió el cierre exacto: $1,000, 1 llena, 10 kg y 4 vacías. La transferencia de $630 quedó confirmada en el banco. Bodega: 4 llenas, 40 kg y 54 vacías (D).
- Hoy no encontré huecos: la vuelta fue honesta.

## Errores y cosas confusas

**1. El recibo de pago no enseña todos los descuentos**
- "Te pagaron $1,198" solo lista la caseta de $150. Me descontaron $167: faltan los $17 que venían de la semana anterior.
- Tampoco dice cuánto gané ($1,200 de base y $165 de comisión). Es lo mismo del 22 de junio, cuando enseñó $650 de $1,300. Captura 1435.

**2. No pude vender mitad efectivo y mitad fiada**
- A La Tía Meche no se le puede fiar porque ya debe $450, y la venta rápida cobra todo en el momento. **La app lo explica bien; no es error.** Queda por probar con un cliente que no deba. Capturas 1440, 1444, 1446.

## Ya funciona
1. **Dejé de ser encargado:** la app abrió como chofer y el menú ya no trae "Entrar como encargado". Captura 1436.
2. **Fiar:** a Doña Chela, sin deuda, la dejó; enseñó su límite, su buró y en cuánto queda su deuda. Pide el ticket obligatorio. Capturas 1438, 1439, 1443.
3. **Freno a fiados:** "No se le puede fiar: solo de contado. El cliente ya debe $450 de antes". Captura 1440.
4. **Abono de $100 junto con una venta:** la deuda bajó de $450 a $350. Capturas 1444, 1445.
5. **El cierre separa todo bien:** vendido $1,980, menos $450 a crédito, más $100 de abono, menos $630 de transferencia: entregar $1,000. Captura 1450.

6. **La comisión del día es correcta:** $42.22. Son 3 cajas cobradas ($30), 10 kg ($10) y $2.22 por el abono; la caja fiada no paga hasta que se cobre.
7. **Reiniciar la app a la mitad del cierre no perdió nada:** siguieron las 4 ventas y el paso 6. Preguntó "Tenías algo a medias. ¿Quieres seguir donde ibas o regresar a tu ruta?". Captura 1458.

## Dato por revisar, no lo cuento como error
- Antes de enviar, la app dejó de recibir toques, incluso los del dedo; ni mandarla atrás y regresarla lo arregló. Reiniciarla sí. Lo más probable es que lo haya causado mi conexión de pruebas al contestar las ventanas de confirmar. Lo reporto solo por si le pasa a alguien sin la computadora conectada.

## Números del día
- Subí 5 cajas y 20 kg. Fiada $450; contado $450 y $450; transferencia $630 (1 caja y 10 kg); abono $100.
- Entregué $1,000, 1 llena, 10 kg y 4 vacías. 90,990 a 91,000 km. Tanque 3/4, sin gasolina.
- Anotado y real iguales. No debo nada.
