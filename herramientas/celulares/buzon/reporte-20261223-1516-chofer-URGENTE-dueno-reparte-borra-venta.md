# URGENTE · 1.0.103 · Cuando el dueño sale a repartir, se reinicia la ruta del chofer y se BORRA una venta

21 de enero simulado. Dueño: Redmi. Chofer: S7. Lo vimos en los dos celulares. `ultimaFalla` vacía y `fallas` en 0. No se arregló nada.

## Pasos exactos
1. 07:36 · El chofer sale con 12 cajas y 40 kg y 4 clientes (11, 12, 14, 16). Odómetro 89,300, tanque Lleno.
2. 07:36:45 · Dueño: Inicio → "Salir a repartir" → "Escoger uno por uno" → 14 y 16 (los dos eran del chofer) → "Salir a repartir".
3. 07:37:34 · El chofer guarda una venta en el cliente 11: 2 cajas y 10 kg, $630 de contado. La app dice "Entrega guardada".
4. El chofer toca "Seguir con la ruta" y regresa a Ruta.
5. Unos 90 segundos después, el dueño regresa a su vista de administrador.

## Qué se esperaba
Que al chofer le desaparecieran 14 y 16, con un aviso, y que lo demás siguiera igual.

## Qué pasó
**Después del paso 4 (dueño en su ruta):**
- El chofer ve "Iniciar el día" otra vez: inspección "falta", fotos 0 de 4, odómetro 89,110, tanque 1/2, 0 cajas y 0 kg.
- Las 10 cajas y 30 kg que traía desaparecen del inventario (`S.inv.reparto` 10 → 0, `repartoKg` 30 → 0) y las taras bajan de 170 a 160.
- 14 y 16 siguen en la ruta del chofer y también están en la del dueño: repetidos. Al chofer no le sale ningún aviso.
- La venta de $630 todavía está.

**Después del paso 5 (dueño otra vez en administrador):**
- Regresa la salida del chofer (12 cajas, 40 kg, odómetro 89,300) y ya solo tiene 11 y 12.
- **La venta de $630 desaparece en los dos celulares.** El cliente 11 sale como pendiente y la camioneta como si trajera 12 cajas y 40 kg.
- En el celular del chofer, la ruta del dueño queda vacía: 14 y 16 no los tiene nadie.

## Por qué es grave
- Se pierde dinero registrado, sin aviso. El chofer ya cobró $630 y nadie sabe que existieron.
- Mientras la salida está borrada, el chofer podría iniciar otra vez declarando 0 cajas y quedarse con 10 cajas y 30 kg (unos $3,140). Esto último no lo hice: es lo que permite la pantalla.

## Pista (sospecha, sin comprobar en el código)
El celular del dueño parece subir una ruta vacía del chofer al entrar a su ruta y, al regresar, una copia guardada cuando salió (sin la venta que se hizo después). Revisar qué hacen `arSt` / `arSaved` con la ruta del chofer que estaba cargada (`S.chofHoy`). Se parece al reporte 0542 y al punto 2 del 1440.

## Capturas
026 (salida reiniciada), 027 y 028 (paso 7 de 7 y clientes que siguen), 029 (salida de regreso sin la venta).
