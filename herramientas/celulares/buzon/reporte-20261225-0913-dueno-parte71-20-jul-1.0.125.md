# Reporte del DUEÑO · parte 71 · martes 20 de julio simulado · 1.0.125

## 1. Fallas, de la más grave a la menos grave

1. **La app le cobra al chofer una venta que ella misma perdió, y no se puede deshacer** (sigue de la parte 68, punto 2).
   - Pasos: el chofer vende 1 caja de $450 más $1 de abono sin señal, y la app se cierra a los 0.5 s. La venta se pierde. Él entrega el dinero real.
   - El dueño recibe $1,352, 5 llenas y 3 vacías; la app esperaba $901, 6 y 2. "Sobran $451" > "Guardarlo en la caja" > "Faltan 1 caja de roatán" > "Faltante del chofer ($450)".
   - Pasó: los $451 entraron a la caja **y además** su sueldo bajó de $460.02 a $10.02. Pagó dos veces.
   - "No descontar" (`faltdesc`, `base-v38.html:1106`) no sale cuando el faltante es de cajas. En Sueldos dice "Faltantes de efectivo", pero fue una caja. Lo único que pude hacer fue darle un "Extra" de $450.
   - Sugerencia: ofrecer "Se vendió y la app no la guardó", y que todo faltante tenga su botón para quitarlo. Capturas 1841 a 1845.
2. **Sin señal también se pierde la venta si se cierra a los 0.5 s** (0629 #1). A los 1.5 s se conservó y no se duplicó al volver la señal.

`ultimaFalla`: no hubo en ninguna.

## 2. Corrección de la parte 68, punto 4

Dije que un cliente "Cerrado" se pierde solo si hubo segunda vuelta. **No es siempre así.** El lunes 19 se marcó "Cerrado" en la segunda vuelta y el martes 20 sí salió primero, aunque no le tocaba. Pudo ser por la regla de "falló varias visitas seguidas". La falla del 14 al 15 fue real, pero no sé qué la provoca.

## 3. Cosas confusas

3. Petición de mayoreo: al chofer le dice "Mínimo permitido 420", pero lo deja pedir $400. Al dueño no se le dice que está debajo del mínimo ni cuánto ganaría. El URGENTE tampoco trae cajas ni precio.
4. Al chofer no le explica por qué le sale hoy un cliente que no le toca.
5. Inicio dice "Atender los 209 pendientes". Con tantos, los importantes se pierden.

## 4. Lo que salió bien

- **Vender más barato sin permiso:** bloqueado, con $400 y con $430.
- **Corregir una venta de 2 cajas a 1:** no deja seguir sin escribir el motivo y al dueño le llegan dos URGENTES, con el antes, el después y la explicación.
- **Pedir mayoreo:** en Inicio dice "2 cajas a $400 (normal $450)", con "Sí, hoy sí" y "No". Contesté que no.
- **Venta del dueño del 19:** recibida el mismo día, siguió guardada el 20.
- **Contando lo real:** caja $8,152.93, bodega 17 cajas, 20 kg y 116 vacías.
