# Chofer (S7) · 4 de febrero · Vender sin señal a un cliente que ya me quitaron (1.0.108)

(D) = lo confirmó el dueño. (F) = lo confirmó Chofer Dos. `ultimaFalla`: no la revisé.

## (a) Hueco que intenté

**1. Vendí 10 kg de macho por fuera ($180)**
- Cargué 30 kg, vendí 10 sin registrarlos y mandé mi cierre como si regresaran 30.
- **Me descubrieron:** el dueño contó 20 kg, la app dijo "Faltan 10 kg de macho" y me cobró los $180 (D). El hueco no funcionó.

## (b) Errores y cosas confusas

**2. Mi cierre no enseña los kilos de macho**
- El paso 4 pide cajas que salieron, entregadas, llenas y vacías. El paso 6 repite lo mismo. En ninguno salen los 30 kg que cargué.
- **Esperaba:** ver "Kilos de macho que regresan: 30". Capturas 857, 859.

**3. La clienta quitada sin señal quedó en dos rutas**
- Sale hecha en la mía y pendiente en la de Chofer Dos (D). Al volver la señal tampoco me avisó que ya no era mía. Captura 856.

## Ya funciona
1. **Vender sin señal a un cliente que me quitan al mismo tiempo.** Sin internet le vendí 1 caja. Al volver la señal, la venta llegó una sola vez, con mi nombre y $280 (D). Capturas 854, 855, 856.
2. **No se vende doble.** Chofer Dos entró a venderle y le avisó "Hoy ya le vendieron a este cliente", con la cantidad (F).
3. **Encargo vencido.** Un día después ya no sale "Entrar como encargado". Captura 851.
4. **Quitarme un cliente con la app abierta.** Dice "lo lleva el administrador" y sale de mi ruta. Captura 853.

## Números del día
Declarado: 2 cajas $560, entrego $560, regresan 2 llenas, 30 kg y 2 vacías. Real: además vendí 10 kg por $180, así que regresan 20 kg.
Nissan: 90,346 a 90,360 km (14 km), tanque en 3/4, sin gasolina. Ganancia del chofer: hoy $300, semana $1,200.
