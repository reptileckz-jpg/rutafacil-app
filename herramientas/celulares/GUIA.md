# Probar Ruta Fácil en 2 celulares conectados a la PC

Con esto, Claude Code en tu PC puede usar la app de verdad en dos celulares (uno de **dueño** y uno de **repartidor**), tocar, escribir, mover el GPS, poner fotos y ver por dentro qué falla.

Todo pasa en una **app aparte** ("RF Pruebas") y en una **nube aparte** (un proyecto de Firebase solo para pruebas). La app real y los datos del negocio no se tocan.

---

## Parte 1 · Crear la nube de pruebas (una sola vez, unos 15 minutos)

1. Entra a <https://console.firebase.google.com> con tu cuenta de Google y toca **Agregar proyecto**.
   - Nombre: `rutafacil-pruebas` (o parecido). **No** uses el proyecto `platanos-nietos`.
   - Google Analytics: no hace falta.
2. En el proyecto nuevo:
   - **Authentication → Comenzar → Correo electrónico/contraseña → Habilitar → Guardar.**
   - **Firestore Database → Crear base de datos →** ubicación la más cercana (por ejemplo `nam5`) **→ modo producción.**
3. **Configuración web** (para la APK de pruebas):
   - Engrane ⚙️ → **Configuración del proyecto → General → Tus apps →** ícono `</>` (Web) → nombre `rf-pruebas` → **Registrar app.**
   - Te muestra un bloque `const firebaseConfig = { apiKey: "...", authDomain: "...", projectId: "...", ... }`.
   - Copia lo de adentro de las llaves y déjalo como JSON, con comillas en los nombres. Ejemplo:
     `{"apiKey":"AIza...","authDomain":"rutafacil-pruebas.firebaseapp.com","projectId":"rutafacil-pruebas","storageBucket":"rutafacil-pruebas.firebasestorage.app","messagingSenderId":"123","appId":"1:123:web:abc"}`
4. **Llave para publicar las reglas** (para que la nube de pruebas tenga las mismas reglas que la real):
   - ⚙️ → **Configuración del proyecto → Cuentas de servicio → Generar nueva clave privada.** Se baja un archivo `.json`.
   - **No lo compartas ni lo subas al repositorio.** Solo va en GitHub como secreto (paso 5).
5. En GitHub: repositorio → **Settings → Secrets and variables → Actions → New repository secret**:
   - `PN_FB_PRUEBAS` = el JSON del paso 3.
   - `FIREBASE_SA_PRUEBAS` = todo el contenido del archivo `.json` del paso 4.
   - Después borra ese archivo de tu computadora.
6. Avísame en el chat cuando estén los 2 secretos: yo mando armar la APK de pruebas (eso también le pone a la nube de pruebas las mismas reglas que la real).

## Parte 2 · Armar la APK de pruebas

1. Yo la mando armar desde el chat. Si algún día la quieres armar tú: GitHub → **Actions → "Armar APK" → Run workflow →** en "Use workflow from" deja `main` (o la rama que te diga) → prende la palomita **"APK de PRUEBAS"** → **Run workflow.**
2. Cuando termine (unos 5 min), en **Releases** aparece **"Ruta Fácil PRUEBAS 1.0.N"** (marcada *Pre-release*). Descarga `RutaFacil-PRUEBAS-1.0.N.apk`.
   - El link de la APK real ("la última") no cambia.
3. Instálala en los 2 celulares. Sale como **"RF Pruebas"**, junto a la app real (no la reemplaza). Arriba dice **🧪 PRUEBAS**.

## Parte 3 · Preparar la PC (Windows)

Instala, en este orden:

1. **Git**: <https://git-scm.com/download/win> (siguiente, siguiente).
2. **Node.js LTS**: <https://nodejs.org> (siguiente, siguiente).
3. **Herramientas de Android (ADB)**: <https://developer.android.com/tools/releases/platform-tools> → "Download SDK Platform-Tools for Windows".
   - Descomprime en `C:\platform-tools`.
   - Agrégalo al PATH: Inicio → "variables de entorno" → Path → Nuevo → `C:\platform-tools`.
4. **Claude Code**: abre **CMD** y escribe `npm install -g @anthropic-ai/claude-code`.
5. Baja el proyecto y las herramientas:
   ```
   cd %USERPROFILE%
   git clone https://github.com/reptileckz-jpg/rutafacil-app.git
   cd rutafacil-app
   git checkout ccr-9313fe8c-6vvl6f
   cd herramientas\celulares
   npm install
   npx playwright install chromium
   ```

   (El `git checkout` es mientras esto no esté publicado en `main`; después ya no hace falta.)

## Parte 4 · Preparar los 2 celulares

En cada celular:

1. **Ajustes → Acerca del teléfono →** toca 7 veces **"Número de compilación"** (o "Versión de MIUI") → se prenden las **Opciones de desarrollador**.
2. **Opciones de desarrollador →** prende **Depuración USB**. En Xiaomi también **"Depuración USB (ajustes de seguridad)"** y **"Instalar vía USB"**.
3. Conecta el cable a la PC → en el celular acepta **"¿Permitir depuración USB?"** (palomita "Siempre").
4. En CMD: `adb devices` → deben salir los 2 con la palabra `device`.
5. **GPS falso con la app cerrada** (opcional, para probar el GPS de fondo):
   - Instala una app de ubicación falsa (por ejemplo "Fake GPS Location").
   - **Opciones de desarrollador → "Seleccionar app de ubicación de prueba" →** esa app.
   - Con la app abierta, `ruta-gps.js` mueve el GPS sin esa app.

## Parte 5 · Empezar

En CMD:
```
cd %USERPROFILE%\rutafacil-app
claude
```
Y escríbele, por ejemplo:

> Lee herramientas/celulares/CLAUDE.md. Tengo 2 celulares conectados: el del dueño y el del repartidor, con RF Pruebas. Arma el negocio de prueba, haz un día completo de reparto con GPS falso y fotos, y dime qué errores encuentras.

**Importante:** lo que Claude Code arregle en tu PC, que lo suba a una **rama** (no a `main`). Luego me dices aquí y yo lo reviso, corro todas las pruebas y lo publico como siempre.
