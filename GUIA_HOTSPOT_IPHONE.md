# Guía: Conectar Arduino al Hotspot del iPhone

## 📱 Configurar Hotspot en iPhone

### Paso 1: Activar Hotspot Personal

1. Abre **Configuración** en tu iPhone
2. Toca **Hotspot Personal** (o **Internet Compartido**)
3. Activa el interruptor **"Permitir que otros se unan"**

### Paso 2: Ver SSID y Contraseña

**SSID (Nombre de la red):**
- El SSID es el **nombre de tu iPhone**
- Lo puedes ver en: **Configuración → General → Acerca de → Nombre**
- O simplemente aparece como el nombre de la red WiFi cuando activas el hotspot

**Contraseña:**
- Ve a **Configuración → Hotspot Personal**
- La contraseña aparece debajo de "Permitir que otros se unan"
- Si dice "Wi‑Fi Password", esa es tu contraseña
- Puedes tocarla para cambiarla si quieres

### Paso 3: Anotar los Datos

Ejemplo:
- **SSID**: `iPhone de Nicolás` (o el nombre que tenga tu iPhone)
- **Contraseña**: `abc123xyz` (la que aparece en Hotspot Personal)

## 🔧 Configurar el Arduino

1. Abre `arduino/radar_wifi.ino`
2. Busca estas líneas:
   ```cpp
   const char* ssid = "TU_WIFI_SSID";
   const char* password = "TU_WIFI_PASSWORD";
   ```
3. Reemplaza con tus datos:
   ```cpp
   const char* ssid = "iPhone de Nicolás";  // Tu nombre de iPhone
   const char* password = "abc123xyz";      // Tu contraseña del hotspot
   ```
4. Sube el código al Arduino

## ⚠️ Importante

### Mantener el Hotspot Activo

- **El hotspot debe estar activo** mientras uses el Arduino
- Si se desactiva automáticamente, ve a **Configuración → Hotspot Personal → Maximizar Compatibilidad** (actívalo)
- O mantén la pantalla del iPhone encendida

### Ver la IP del Arduino

1. Después de subir el código, abre el **Monitor Serial** (9600 baudios)
2. Deberías ver algo como:
   ```
   WiFi conectado!
   IP asignada: 172.20.10.2
   ```
3. **Anota esta IP** - la necesitarás en la app

### Conectar la App

1. **Asegúrate de que tu iPhone esté usando datos móviles** (no WiFi)
2. Abre la app
3. Ingresa la IP que viste en el Monitor Serial
4. Conecta

## 🔍 Si No Ves la IP

Si el Arduino no se conecta:

1. **Verifica que el hotspot esté activo** en el iPhone
2. **Verifica el SSID** - debe ser exactamente igual (mayúsculas/minúsculas importan)
3. **Verifica la contraseña** - debe ser exacta
4. **Espera unos segundos** - la conexión puede tardar
5. **Revisa el Monitor Serial** para ver mensajes de error

## 💡 Tips

- **Nombre del iPhone**: Si quieres cambiarlo, ve a **Configuración → General → Acerca de → Nombre**
- **Contraseña simple**: Puedes cambiar la contraseña del hotspot a algo más simple en **Configuración → Hotspot Personal**
- **Consumo de datos**: El hotspot consume datos móviles, pero para este proyecto el consumo es mínimo (solo texto)

## 📋 Resumen Rápido

1. **iPhone**: Configuración → Hotspot Personal → Activar
2. **Anotar**: SSID (nombre del iPhone) y contraseña
3. **Arduino**: Cambiar `ssid` y `password` en el código
4. **Subir código** al Arduino
5. **Ver IP** en Monitor Serial
6. **Conectar app** con esa IP

## 🔄 Alternativa: Usar WiFi de Casa

Si prefieres usar WiFi de casa (no consume datos móviles):

1. Conecta tu iPhone al WiFi de casa
2. Conecta el Arduino al mismo WiFi
3. Usa el SSID y contraseña de tu router WiFi
4. Funciona igual, pero no consume datos móviles




