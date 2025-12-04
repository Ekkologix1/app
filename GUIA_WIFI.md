# Guía Rápida: Usar WiFi en lugar de Bluetooth

## 🎉 ¡Excelente Noticia!

Tu Arduino Uno R4 WiFi tiene WiFi integrado, lo que significa:

- ✅ **Funciona con Expo Go** (no necesitas build nativo)
- ✅ **No necesitas cuenta de desarrollador**
- ✅ **Más fácil de configurar**
- ✅ **Más estable que Bluetooth**

## Pasos Rápidos

### 1. Configurar el Arduino

1. Abre `arduino/radar_wifi.ino` en el IDE de Arduino
2. Cambia estas líneas con tus datos WiFi:
   ```cpp
   const char* ssid = "TU_WIFI_SSID";
   const char* password = "TU_WIFI_PASSWORD";
   ```
3. Sube el código al Arduino
4. Abre el Monitor Serial (9600 baudios)
5. **Anota la IP** que aparece (ej: `192.168.1.100`)

### 2. Ejecutar la App

```bash
npm start
```

### 3. Conectar en la App

1. Abre la app en tu iPhone (usa Expo Go)
2. Ingresa la IP del Arduino
3. Toca "Conectar al Arduino"
4. ¡Listo! Deberías ver los datos del radar

## ⚠️ Importante

- Tu iPhone y el Arduino deben estar en la **misma red WiFi**
- La IP puede cambiar cada vez que reinicies el Arduino
- Si cambia, solo actualiza la IP en la app

## Archivos Actualizados

- ✅ `arduino/radar_wifi.ino` - Código Arduino con WiFi
- ✅ `utils/WiFiService.js` - Servicio WiFi para la app
- ✅ `App.js` - Actualizado para usar WiFi

## ¿Problemas?

Revisa `arduino/README_WIFI.md` para solución de problemas detallada.




