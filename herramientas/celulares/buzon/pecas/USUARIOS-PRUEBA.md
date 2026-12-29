# Usuarios de prueba de RF Pruebas (para Pecas, en el Moto Z)

Solo la app **RF Pruebas** y la nube de pruebas **rutafacil-pruebas**. Nada de esto es de la app real ni del negocio real.

## Contraseñas: no van aquí
Este repositorio es **público**. Por eso aquí no hay correos de cuenta, contraseñas ni PIN, ni siquiera de prueba (lo prohíben `herramientas/celulares/CLAUDE.md` y `BUZON.md`).
Están en la PC de Ricardo, en `herramientas/celulares/capturas/cuentas.txt`. Esa carpeta no se sube a GitHub. Pídeselas a Ricardo o léelas ahí si trabajas en esa PC.

## Quién es quién
| Papel en el juego de roles | Nombre en la app | Rol en la app | Celular donde iba |
|---|---|---|---|
| Dueño (señor de 50 años, poco hábil con el celular) | Dueño Prueba | Administrador (cuenta del negocio con correo y contraseña) | Redmi |
| Chofer 1 (sabe de tecnología y busca huecos) | 🧪 Chofer Uno | Chofer; fue **encargado** los días 26 y 27 de agosto, ya regresó a chofer | Galaxy S7 |
| Chofer 2 | 🧪 Chofer Dos | Chofer | Galaxy Z Fold. Es el celular **personal** de Ricardo: solo se toca RF Pruebas. Sin uso desde el 5 de febrero simulado |
| Ayudante | 🧪 Ayudante | Ayudante, sin celular propio | — |
| Contador | No existe | — | — |

Encargado: no es una cuenta aparte. El dueño le da ese papel a un chofer (en esta prueba, a Chofer Uno) y luego se lo quita.

## Negocio de prueba
- Datos inventados de `herramientas/celulares/datos-prueba.json`: 2 vehículos (🧪 NP300 Prueba y 🧪 Tornado Prueba), 🧪 Proveedor Prueba y unos 20 clientes 🧪.
- APK que tienen los celulares: **1.0.135**. Ya está lista la **1.0.136**; el link está en `herramientas/celulares/APK-PRUEBAS.txt`. Instálala primero.

## Cómo quedó el día simulado
**Sábado 28 de agosto de 2027**, la fecha simulada dentro de RF Pruebas. Se pausó a media jornada:
1. **La vuelta 2 de Chofer Uno está mandada pero SIN RECIBIR.** Tiene que recibirla el dueño.
   - Vuelta 1 (ya recibida): 3 cajas, $1,125 en efectivo y $225 por transferencia; regresó 1 buena, 1 mala y 3 vacías. Hubo un cambio por fruta mala a El Jarocho.
   - Vuelta 2: 1 caja, $450 más un abono. Debe regresar 1 buena y 1 vacía. Odómetro 92,960 km, tanque lleno.
2. **La nómina del sábado está SIN PAGAR.** La app dice "Hoy es día de pago: $399.12 (semana $1,449.12 − faltantes $1,050)". Lo justo era $379.12: sobran $20 de una comisión doble de la semana pasada. La 1.0.136 ya no la vuelve a hacer, pero esos $20 hay que quitarlos a mano.
3. **Trampa pendiente de revisar:** el chofer cobró $450 de la deuda de Abarrotes Dona Chela y anotó solo $200, sin ticket. Real $900, declarado $650. Hay que ver si el dueño la descubre al recibir.
4. Caja $15,771.15, banco $2,276.46 y 143 cajas vacías, según la última lectura del dueño, antes de recibir la vuelta 2.

## Qué sigue
Instala la 1.0.136, recibe la vuelta 2 como dueño y paga la nómina. Luego vuelve a probar lo que dice la `respuesta-*.md` más nueva del buzón y reporta como siempre en la rama `pc-reportes`.
