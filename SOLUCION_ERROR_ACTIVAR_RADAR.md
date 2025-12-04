# Solución: Error "Network request failed" al Activar Radar

## 🔴 Problema

Al presionar "Activar Radar", aparece el error:
```
No se pudo activar el radar: Network request failed
```

Este error significa que la app no puede comunicarse con el Arduino al intentar activar el radar.

## ✅ Soluciones Implementadas

He mejorado el código para:

1. **Timeout de 5 segundos** - La petición no se queda colgada indefinidamente
2. **Mensajes de error más claros** - Te dice exactamente qué verificar
3. **Verificación de conexión** - Verifica que estés conectado antes de intentar activar
4. **Limpieza de estado** - Si falla, el estado queda limpio

## 🔧 Pasos para Resolver

### 1. Verificar Conexión WiFi

**CRÍTICO**: Tu iPhone y el Arduino deben estar en la **misma red WiFi**.

- ✅ Si usas **hotspot del iPhone**: 
  - El hotspot debe estar **ACTIVO**
  - El Arduino debe estar conectado a ese hotspot
  - Tu iPhone debe estar usando ese hotspot (no otra WiFi)

- ✅ Si usas **WiFi de casa**: 
  - Tu iPhone debe estar en la misma WiFi
  - El Arduino debe estar en la misma WiFi

### 2. Verificar que Estés Conectado

1. En la app, verifica que aparezca:
   - ✅ "Conectado" con un punto verde
   - ✅ La IP del Arduino visible

2. Si no está conectado:
   - Presiona "Conectar" primero
   - Ingresa la IP correcta
   - Espera a que diga "Conectado"

### 3. Probar Desde el Navegador (Diagnóstico)

**Prueba desde Safari en tu iPhone**:

1. Abre Safari
2. Escribe: `http://[IP]/status`
   - Ejemplo: `http://172.20.10.2/status`
3. Deberías ver: `RADAR:OFF` o `RADAR:ON`

**Si esto funciona** → El Arduino funciona, el problema es temporal de conexión.
**Si esto NO funciona** → Problema de red, verifica WiFi.

### 4. Probar Activar Desde el Navegador

1. En Safari, ve a: `http://[IP]/start`
2. Deberías ver: `RADAR:ON`
3. Si funciona aquí, pero no en la app, es un problema temporal

### 5. Verificar el Monitor Serial del Arduino

Cuando presionas "Activar Radar" en la app, deberías ver en el Monitor Serial:
```
Cliente conectado
RADAR:ON (vía HTTP)
```

Si no ves esto, el Arduino no está recibiendo la petición.

## 🔄 Solución Rápida

1. **Desconectar y Reconectar**:
   - Presiona "Desconectar"
   - Espera 2 segundos
   - Presiona "Conectar" de nuevo
   - Ingresa la IP
   - Intenta activar el radar

2. **Reiniciar el Hotspot** (si usas hotspot):
   - Desactiva el hotspot
   - Espera 5 segundos
   - Actívalo de nuevo
   - Reconecta el Arduino
   - Reconecta desde la app

3. **Verificar IP del Arduino**:
   - Abre el Monitor Serial
   - Busca "IP asignada:"
   - Usa esa IP exacta en la app

## 💡 Causas Comunes

1. **Hotspot se desconectó** - El hotspot del iPhone se desconectó
2. **Arduino perdió WiFi** - El Arduino se desconectó de la red
3. **IP cambió** - El Arduino obtuvo una IP diferente
4. **Arduino no responde** - El Arduino está bloqueado o colgado

## 🆘 Si Nada Funciona

1. **Reiniciar Arduino**:
   - Desconéctalo
   - Espera 5 segundos
   - Reconéctalo
   - Espera a que se conecte a WiFi
   - Verifica la IP en el Monitor Serial

2. **Reiniciar la App**:
   - Cierra Expo Go completamente
   - Ábrelo de nuevo
   - Recarga la app (agita el teléfono → Reload)

3. **Verificar Código del Arduino**:
   - Asegúrate de que el código esté actualizado
   - Verifica que el SSID y password sean correctos

