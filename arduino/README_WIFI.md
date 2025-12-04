# Código Arduino WiFi para Sistema de Radar

Este código es para **Arduino Uno R4 WiFi** que tiene WiFi integrado.

## ✅ Ventajas de Usar WiFi

- ✅ **Funciona con Expo Go** (no requiere build nativo)
- ✅ **No requiere cuenta de desarrollador**
- ✅ **Más fácil de configurar** que Bluetooth
- ✅ **Mayor rango** de conexión
- ✅ **Más estable** que Bluetooth

## Componentes Necesarios

1. **Arduino Uno R4 WiFi** (con WiFi integrado)
2. **Sensor Ultrasonido HC-SR04**
3. **Servo Motor SG90** (o similar)
4. **Cables jumper**

## Esquema de Conexiones

### Sensor Ultrasonido (HC-SR04)

```
HC-SR04        →    Arduino R4 WiFi
─────────────────────────────
VCC            →    5V
GND            →    GND
Trig           →    Pin 7
Echo           →    Pin 8
```

### Servo Motor

```
Servo          →    Arduino R4 WiFi
─────────────────────────────
Cable Rojo     →    5V
Cable Negro    →    GND
Cable Amarillo →    Pin 9
```

**Nota**: No necesitas módulo Bluetooth, el WiFi está integrado en el Arduino R4 WiFi.

## Instalación

1. **Abrir el código**:
   - Abre `arduino/radar_wifi.ino` en el IDE de Arduino

2. **Configurar WiFi**:
   - En el código, busca estas líneas:
   ```cpp
   const char* ssid = "TU_WIFI_SSID";
   const char* password = "TU_WIFI_PASSWORD";
   ```
   - Reemplaza con el nombre y contraseña de tu red WiFi

3. **Instalar librería** (si es necesario):
   - El Arduino R4 WiFi usa `WiFiS3.h` que viene incluida
   - Si no la encuentras, actualiza el IDE de Arduino

4. **Subir el código**:
   - Conecta el Arduino a tu computadora
   - Selecciona: **Herramientas → Placa → Arduino UNO R4 WiFi**
   - Selecciona el puerto COM correcto
   - Sube el código: **Sketch → Subir**

5. **Verificar conexión**:
   - Abre el **Monitor Serial** (9600 baudios)
   - Deberías ver:
     ```
     Conectando a WiFi...
     WiFi conectado!
     IP asignada: 192.168.1.100
     ```
   - **¡Anota esta IP!** La necesitarás en la app

## Uso en la App

1. **Abre la app** en tu iPhone
2. **Ingresa la IP** que viste en el Monitor Serial
3. **Toca "Conectar al Arduino"**
4. **¡Listo!** Deberías ver los datos del radar en tiempo real

## Solución de Problemas

### El Arduino no se conecta a WiFi

- Verifica que el SSID y contraseña sean correctos
- Asegúrate de que la red WiFi sea 2.4GHz (no 5GHz)
- Verifica que el Arduino esté cerca del router

### No veo la IP en el Monitor Serial

- Espera unos segundos, la conexión puede tardar
- Verifica que el código se haya subido correctamente
- Revisa que el Monitor Serial esté a 9600 baudios

### La app no se conecta

- Verifica que tu iPhone esté en la **misma red WiFi** que el Arduino
- Verifica que la IP sea correcta
- Asegúrate de que el Arduino esté encendido
- Prueba abrir `http://[IP]/radar` en un navegador web

### Los datos no aparecen

- Verifica las conexiones del sensor (Trig y Echo)
- Verifica la conexión del servo
- Revisa el Monitor Serial para ver si hay errores

## Personalización

### Cambiar Rango de Ángulo

```cpp
const int minAngle = 0;   // Ángulo mínimo
const int maxAngle = 180; // Ángulo máximo
```

### Cambiar Velocidad de Escaneo

```cpp
const int stepAngle = 2;   // Grados por paso (mayor = más rápido)
const int delayTime = 15;  // Delay entre mediciones (ms)
```

### Cambiar Puerto del Servidor

```cpp
WiFiServer server(80);  // Cambia 80 por otro puerto si es necesario
```

Y en la app, usa ese mismo puerto al conectar.

## Comparación: WiFi vs Bluetooth

| Característica | WiFi | Bluetooth |
|---------------|------|-----------|
| **Rango** | ~30-50m | ~10m |
| **Velocidad** | Más rápido | Más lento |
| **Expo Go** | ✅ Funciona | ❌ Requiere build nativo |
| **Cuenta Developer** | ❌ No necesaria | ✅ Necesaria (iOS) |
| **Configuración** | Fácil | Más compleja |
| **Estabilidad** | Muy estable | Puede desconectarse |

## 📚 Recursos

- [Arduino Uno R4 WiFi Documentation](https://docs.arduino.cc/hardware/uno-r4-wifi)
- [WiFiS3 Library Reference](https://www.arduino.cc/reference/en/libraries/wifis3/)




