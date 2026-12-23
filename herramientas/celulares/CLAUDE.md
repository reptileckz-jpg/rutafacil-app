# Pruebas en celulares reales (Claude Code en la PC de Ricardo)

Lee también: `../../fuente/CONTEXTO-PARA-OTRA-IA.md` (sección 0 y "Cómo se trabaja") y `../../fuente/REGLAS-NUMEROS.md`.

## Reglas (obligatorias)
- Habla con Ricardo en **español sencillo de México**. No es programador: di qué pasaba, qué hiciste y una lista corta de qué probar. Si hay que preguntarle algo, dale opciones.
- **Solo la app de pruebas `com.rutafacil.pruebas` ("RF Pruebas") y la nube de pruebas.** Nunca abras, toques ni revises la app real `com.rutafacil.app`, y nunca uses el proyecto `platanos-nietos`. `lib.js` se detiene si la app no es la de pruebas: no le quites eso.
- Los datos que generes son inventados (`datos-prueba.json`, todos con 🧪). Nada de datos reales del negocio.
- El repositorio es **PÚBLICO**: no subas capturas, correos, contraseñas, llaves ni archivos `.json` de Firebase. Las capturas van en `herramientas/celulares/capturas/` (no se suben).
- **No publiques**: nada de push a `main`. Los arreglos van en una rama `pc-<tema>` con commits `[skip ci]`; Ricardo los pasa al chat de la nube para revisarlos y publicarlos.
- Si arreglas algo de la app: va en una capa nueva `fuente/capas/tema-<nombre>NN.js` (antes de `tema-quieto-fin.js` en `orden.json`), con su prueba `fuente/pruebas/tNN.js` (formato "N OK · N FAIL"). Nombres de variables de envoltura únicos (`var _algoNN = f; f = function…`): un nombre repetido traba la app. Arma con `bash fuente/capas/build.sh` (Git Bash).
- Los números SIEMPRE cuadran. Nunca borres registros.

## Herramientas (en esta carpeta)
- `node celulares.js lista` → los celulares (serial, modelo, si tienen RF Pruebas).
- `node celulares.js estado SERIAL` → versión, nube, rol, pantalla, ventanas abiertas, fallas guardadas (`FALLO77`) y últimos toques (`T50`).
- `node celulares.js captura SERIAL capturas/x.png` → captura de la pantalla del celular (míralas para revisar).
- `node celulares.js js SERIAL "<código>"` → corre JavaScript dentro de la app (`S` es el estado; `render()` redibuja).
- `node datos.js SERIAL_DUEÑO` → llena la Configuración inicial con los datos de prueba y la termina.
- `node ruta-gps.js SERIAL [puntos.json] [seg]` → maneja por una ruta con GPS falso (dentro de la app).
- `node fotos.js SERIAL [n]` → fotos de prueba en la galería (Pictures/RFPruebas).
- `lib.js` → `conectar(serial)` da `{d, page}`: `page` es la app por dentro (Playwright: `page.tap`, `page.evaluate`, `page.fill`…); `d` es el celular (`d.tap`, `d.input.type`, `d.screenshot`, `d.shell`).
- Toques: usa toques de verdad (`page.tap(selector)` o `d.input.tap({x,y})`), no `element.click()`, porque los errores de Ricardo salen con toques reales.

## Cómo buscar errores
1. Después de cada paso: `estado` (ventanas encimadas, `fallas > 0`, pantalla que no cambió) y una captura.
2. Prueba como lo hace Ricardo: dedos reales, celular lento, sin señal (modo avión con `adb shell cmd connectivity airplane-mode enable|disable`), app en segundo plano y de regreso, girar pantalla, letra grande.
3. Por cada error: pasos exactos, qué esperabas, qué pasó, captura, `estado` y el texto de `ultimaFalla`. Haz una lista numerada para Ricardo.
