# Solución: Error "Network request failed"

## 🔴 Problema

El error "Network request failed" significa que la app no puede conectarse al Arduino.

## ✅ Soluciones

### 1. Verificar que Estén en la Misma Red

**CRÍTICO**: Tu iPhone y el Arduino deben estar en la **misma red WiFi**.

- ✅ Si usas **hotspot del iPhone**: El Arduino debe estar conectado a ese hotspot
- ✅ Si usas **WiFi de casa**: Tu iPhone debe estar en la misma WiFi

### 2. Verificar la IP

1. **En el Monitor Serial del Arduino**, verifica que la IP sea correcta
2. **En la app**, ingresa esa IP **exactamente igual** (sin espacios, sin puntos al final)

### 3. Probar la Conexión Desde el Navegador

**Antes de probar en la app**, prueba desde el navegador web del iPhone:

1. **Abre Safari** en tu iPhone
2. **Escribe en la barra de direcciones**: `http://[IP]/status`
   - Ejemplo: `http://172.20.10.2/status`
3. **Presiona Enter**
4. **Deberías ver**: `RADAR:OFF` o `RADAR:ON`

**Si esto funciona**, el problema está en la app.
**Si esto NO funciona**, el problema está en la conexión de red.

### 4. Verificar que el Arduino Esté Funcionando

En el Monitor Serial, después de conectarte desde la app, deberías ver:
```
Cliente conectado
```

Si no ves esto, el Arduino no está recibiendo las peticiones.

### 5. Verificar la IP del Hotspot

Si usas hotspot del iPhone:

1. **En el Arduino**, la IP será algo como: `172.20.10.2` o `172.20.10.3`
2. **Verifica** que esa sea la IP que ingresas en la app
3. **El hotspot debe estar activo** mientras usas la app

## 🔍 Diagnóstico Paso a Paso

### Paso 1: Probar desde Navegador

1. Abre Safari en el iPhone
2. Ve a: `http://[IP]/status` (reemplaza [IP] con la IP del Arduino)
3. ¿Ves algo? Si SÍ → El Arduino funciona, el problema es la app. Si NO → Problema de red.

### Paso 2: Verificar Red

1. ¿Tu iPhone está en la misma red que el Arduino?
2. Si usas hotspot: ¿El hotspot está activo?
3. Si usas WiFi: ¿Ambos están conectados?

### Paso 3: Verificar IP

1. ¿La IP en la app es exactamente igual a la del Monitor Serial?
2. ¿No tiene espacios o caracteres extra?

## 💡 Solución Rápida

1. **Cierra la app** completamente
2. **Verifica** que el hotspot/WiFi esté activo
3. **Abre la app** de nuevo
4. **Ingresa la IP** (sin http://, solo la IP)
5. **Intenta conectar** de nuevo

## 🆘 Si Nada Funciona

Prueba conectarte desde el navegador web primero para verificar que el Arduino responde correctamente.

