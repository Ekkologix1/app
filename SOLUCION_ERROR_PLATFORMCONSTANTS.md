# Solución: Error 'PlatformConstants' could not be found

## 🔴 Problema

Este error ocurre cuando hay incompatibilidad entre versiones después de actualizar a SDK 54.

## ✅ Solución: Limpiar Caché y Reinstalar

### Paso 1: Limpiar Caché de Expo

1. **Detén el servidor** (Ctrl+C si está corriendo)

2. **Limpia el caché de Expo**:
   ```bash
   npx expo start -c
   ```

   El flag `-c` limpia el caché automáticamente.

### Paso 2: Si No Funciona - Limpiar Todo

1. **Cierra Expo Go** completamente en tu iPhone

2. **En la terminal**, ejecuta estos comandos uno por uno:

   ```bash
   # Limpiar caché de npm
   npm cache clean --force
   
   # Eliminar node_modules
   rmdir /s /q node_modules
   
   # Eliminar package-lock.json (si existe)
   del package-lock.json
   
   # Reinstalar dependencias
   npm install
   ```

3. **Inicia el servidor con caché limpio**:
   ```bash
   npx expo start -c
   ```

4. **Escanea el código QR** de nuevo

## 🔄 Alternativa: Usar Versión Más Estable

Si el problema persiste, podemos usar una versión intermedia más estable.

