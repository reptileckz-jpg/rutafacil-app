# Reporte del DUEÑO · 1.0.103 · Fin del 22 y mañana del 23 de enero

Redmi, administrador. `ultimaFalla` vacía.

## Correcciones a mis reportes anteriores
- **1554, punto 7 (pista del PIN):** la app **sí rechaza** la pista que contiene el PIN. El error es que de todos modos la escribe en el historial, y la ven el dueño y los otros choferes.
- **1542 (recepción pegada):** `S.recep` sí se limpia si el cierre se recibe el mismo día. Se queda pegada cuando se recibe **al día siguiente** (botón "Enterado").

## (a) Dinero e inventario

### 1. GRAVE: el efectivo de la segunda vuelta desaparece de la caja hasta que el chofer abre su app
1. El 22 recibí dos cierres del mismo chofer: $1,260 y $500. La caja quedó en −$3,540.
2. El 23 abrí yo primero: la caja decía **−$4,040**. Faltaban los $500.
3. Cuando el chofer abrió su app, regresó sola a −$3,540.

**Causa:** `cierresCaja` (`tema-cierres.js:43`) se salta el cierre si existe `vivos['4|2027-01-22']`. La ruta viva del chofer sigue con fecha 22 y ya sin `cierreReg`. Si el chofer descansa, falta todo el día, y un conteo de caja crearía un ajuste falso.

### 2. GRAVE: la segunda vuelta vuelve a pedir la fruta mala de la primera
- Salió con 3, vendió 2 y traía 1. La app pide 0 llenas y 4 malas, y dice "regresan **−3**". Capturas dueno/182, 184.
- Aquí **sí** guardó el faltante de $1,040, el que no se guardó en la primera vuelta. **Ojo al arreglar:** si solo se corrige lo del reporte 1542, se cobraría dos veces.

### 3. GRAVE: la bodega terminó mal el día 22
| | Real | App |
|---|---|---|
| Maduras | 14 | 10 |
| Kilos maduros | 60 | 50 |
| Vacías | 6 | 2 |

Sale de sumar el regreso borrado (reporte 1554) y la carga descontada dos veces (reporte del chofer).

### 4. GRAVE: "Registrar servicio" de un vehículo no cuenta como gasto
- Vehículos → Taller → Cambio de aceite, $850. No baja la caja, no pregunta cómo se pagó y no sale en Gastos. Solo queda en `veh.serv` (`base-v38.html:3651`). Capturas dueno/177, 178.

### 5. GRAVE: los gastos por transferencia no salen del banco
- Ponchadura, $300 por transferencia: se guarda, pero el banco sigue en −$500 y no avisa. Solo los pagos a proveedores escriben en `bancoMov`. Captura dueno/180.

### 6. GRAVE: "Todo cuadra" cuando no cuadra
- Inicio dice "🟢 Todo cuadra · dinero, cajas, kilos, taras, bodega y caja" y justo abajo "⚠ Algo no cuadra: faltan 11 taras", con la caja en negativo. Por dentro, los seis renglones dicen "Día sin movimientos". Capturas dueno/189, 190.
- **Sugerencia:** si no hubo movimientos, no ponerlo en verde, y enseñar lo de ayer si quedó en rojo.

### 7. El estado de cuenta del proveedor sale mal
- No aparece mi pago de $2,000 de hoy, y dice "pagado $1,440.43". Desde ahí se puede compartir por WhatsApp con el saldo equivocado. Captura dueno/171.

### 8. Huecos del chofer
- Un cliente le pagó $780 de su deuda y él anotó "no tenía". Al dueño no le llega aviso, solo un renglón en el historial.

## (b) Confuso para el dueño

9. **Letras blancas sobre rosa claro** en "Algo no cuadra": la explicación casi no se lee. "Datos que faltan · 53" flota y tapa el inventario. Captura dueno/189.
10. Al abrir el día salieron **10 ventanas seguidas**. El faltante de $1,040 fue la 8 de 9; antes salieron avisos que ya había visto.
11. Gastos: "Hoy $0", pero la lista "Hoy viernes" trae $1,830 del jueves. Captura dueno/178.
12. "Lo que va a salir" cuenta con ~$256.67 cuando la caja está en −$4,040. Misma captura.
13. "No alcanza la caja" dice "Hay $0" (son −$4,040), y para un **retiro del dueño** ofrece que el dueño ponga el dinero. Captura dueno/181.
14. El rendimiento de la misma camioneta es 0.25, 0.5 o 2.0 km/L, según la pantalla.
15. Vehículos dice "En bodega" mientras el chofer trae la camioneta. Captura dueno/172.
16. Para pagarle a un proveedor hay que adivinar que está dentro de "Estado de cuenta +". La carga de hoy sale como "Deuda vieja de cargas anteriores". Capturas dueno/170, 171.
17. La foto de fábrica de la camioneta es un camión grande con el logo de otro negocio. Captura dueno/176.

## Lo que sí funcionó
- **"¿Cuadran las cuentas? → Ayer"** es excelente: explica chofer por chofer qué no cuadró. Captura dueno/191.
- El cierre enseña el mayoreo que dio el chofer a mano, con botón para no permitirlo. Captura dueno/184.
- "Kilometraje raro: recorrió 12 km y la ruta era de ~25".
- Fijar el precio enseña el costo nuevo a un lado. El conteo de arranque corrige sin marcar merma.
- Un retiro en efectivo sin dinero sí se detiene.

**Sigue:** 23 de enero con dos choferes al mismo tiempo.
