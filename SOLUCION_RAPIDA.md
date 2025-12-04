# Solución Rápida: Error de Conexión

## 🚀 Solución Más Fácil

Tu IP local es: **192.168.1.29**

### Opción 1: Modo Tunnel (Recomendado)

1. **Detén el servidor** (presiona Ctrl+C en la terminal)

2. **Ejecuta este comando**:
   ```bash
   npx expo start --tunnel
   ```

3. **Espera** a que aparezca el código QR

4. **Escanéalo** con Expo Go en tu iPhone

5. **¡Listo!** Debería funcionar

### Opción 2: Modo LAN (Más rápido, requiere misma WiFi)

1. **Detén el servidor** (Ctrl+C)

2. **Ejecuta**:
   ```bash
   npm start
   ```

3. Cuando aparezca el menú en la terminal, presiona **`s`**

4. Selecciona **`LAN`**

5. **Escanea el código QR** de nuevo

## ⚠️ Importante

- **Si usas hotspot del iPhone**: Usa **modo tunnel**
- **Si ambos están en la misma WiFi**: Puedes usar **modo LAN**

## 📱 Después de cambiar

1. **Cierra Expo Go** completamente en tu iPhone
2. **Abre Expo Go** de nuevo
3. **Escanea el código QR** otra vez

