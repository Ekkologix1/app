# Solución: "Could not connect to the server"

## 🔴 Problema

El error muestra: `exp://127.0.0.1:8081`

Esto significa que el iPhone está intentando conectarse a `127.0.0.1` (localhost), que es la IP local de tu computadora. El iPhone no puede acceder a esa dirección porque está en otro dispositivo.

## ✅ Soluciones

### Solución 1: Usar el Modo Tunnel (Más Fácil) ⭐ RECOMENDADO

1. **Detén el servidor** (Ctrl+C en la terminal si está corriendo)

2. **Inicia Expo con tunnel**:
   ```bash
   npx expo start --tunnel
   ```

3. **Escanea el código QR** de nuevo

4. Esto creará un túnel que funciona desde cualquier red

### Solución 2: Usar la IP Local de tu Computadora

#### Paso 1: Encontrar tu IP Local

**En Windows:**

1. Presiona `Windows + R`
2. Escribe `cmd` y presiona Enter
3. En la terminal, escribe:
   ```cmd
   ipconfig
   ```
4. Busca **"Dirección IPv4"** bajo **"Adaptador de Ethernet"** o **"Adaptador de LAN inalámbrica"**
5. Anota esa IP (ejemplo: `192.168.1.50`)

#### Paso 2: Configurar Expo para usar esa IP

1. **Detén el servidor** (Ctrl+C)

2. **Inicia Expo con tu IP específica**:
   ```bash
   npx expo start --host tunnel
   ```
   
   O si prefieres usar tu IP directamente:
   ```bash
   set EXPO_PACKAGER_PROXY_URL=http://TU_IP:8081
   npx expo start
   ```
   
   Reemplaza `TU_IP` con la IP que encontraste (ej: `192.168.1.50`)

3. **Escanea el código QR** de nuevo

### Solución 3: Asegurarse de estar en la misma red

1. **Verifica que tu iPhone y tu computadora estén en la misma red WiFi**
   - O usa el hotspot del iPhone y conecta tu computadora a ese hotspot

2. **Inicia el servidor**:
   ```bash
   npm start
   ```

3. Cuando veas el código QR, **toca en "Connection"** en la terminal
4. Selecciona **"LAN"** o **"Tunnel"**

## 🚀 Método Más Rápido

### Opción A: Tunnel (Recomendado si tienes problemas de red)

```bash
npx expo start --tunnel
```

**Ventajas:**
- ✅ Funciona desde cualquier red
- ✅ No necesitas estar en la misma WiFi
- ✅ Más confiable

**Desventajas:**
- ⏱️ Puede ser un poco más lento

### Opción B: LAN (Más rápido, requiere misma red)

```bash
npm start
```

Luego en la terminal, cuando aparezca el menú:
- Presiona `s` para cambiar la conexión
- Selecciona `LAN`

## 📱 Verificar en el iPhone

Después de cambiar la conexión:

1. **Cierra Expo Go** completamente
2. **Abre Expo Go** de nuevo
3. **Escanea el código QR** otra vez
4. Debería conectarse correctamente

## 🔍 Verificar la IP Correcta

Para verificar que Expo esté usando la IP correcta:

1. En la terminal, después de `npm start`, deberías ver algo como:
   ```
   › Metro waiting on exp://192.168.1.50:8081
   ```
   
2. Esa IP (`192.168.1.50` en el ejemplo) debe ser la IP de tu computadora en la red local

3. Si ves `exp://127.0.0.1:8081`, ese es el problema

## 💡 Tips

- **Si usas hotspot del iPhone**: La IP será algo como `172.20.10.x`
- **Si usas WiFi de casa**: La IP será algo como `192.168.1.x` o `192.168.0.x`
- **El modo tunnel siempre funciona** pero puede ser más lento

## 🆘 Si Nada Funciona

1. **Reinicia el servidor**:
   ```bash
   # Detener (Ctrl+C)
   npm start
   ```

2. **Usa tunnel mode**:
   ```bash
   npx expo start --tunnel
   ```

3. **Verifica la conexión de red** en tu iPhone

