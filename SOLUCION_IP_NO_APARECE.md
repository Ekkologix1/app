# Solución: No Aparece la IP en el Monitor Serial

## 🔴 Problema

Si no ves la IP en el Monitor Serial, significa que el Arduino no se está conectando al WiFi.

## ✅ Soluciones

### 1. Verificar Configuración de WiFi

Abre `arduino/radar_wifi.ino` y verifica estas líneas:

```cpp
const char* ssid = "TU_WIFI_SSID";
const char* password = "TU_WIFI_PASSWORD";
```

**Debes cambiar:**
- `TU_WIFI_SSID` → El nombre exacto de tu red WiFi o hotspot
- `TU_WIFI_PASSWORD` → La contraseña exacta

**Ejemplo:**
```cpp
const char* ssid = "iPhone de Nicolás";
const char* password = "abc123xyz";
```

### 2. Verificar el Monitor Serial

1. **Abre el Monitor Serial** en el IDE de Arduino
2. **Configura a 9600 baudios** (arriba a la derecha del Monitor Serial)
3. **Reinicia el Arduino** (botón RESET o desconecta/conecta el cable USB)

### 3. Qué Deberías Ver

Si está funcionando correctamente, deberías ver algo como:

```
Conectando a WiFi...
SSID: iPhone de Nicolás
..........
WiFi conectado!
IP asignada: 172.20.10.2
```

### 4. Si Ves Errores

#### Error: "Error: No se pudo conectar a WiFi"

**Posibles causas:**
- ❌ SSID incorrecto (nombre de WiFi)
- ❌ Contraseña incorrecta
- ❌ Red WiFi muy lejos
- ❌ Red WiFi de 5GHz (Arduino R4 WiFi solo funciona con 2.4GHz)

**Solución:**
1. Verifica que el SSID sea **exactamente igual** (mayúsculas/minúsculas importan)
2. Verifica que la contraseña sea **exactamente igual**
3. Si usas hotspot del iPhone, asegúrate de que esté **activo**
4. Acerca el Arduino al router/hotspot

#### El Monitor Serial Está Vacío

**Posibles causas:**
- Monitor Serial no configurado a 9600 baudios
- Cable USB desconectado
- Arduino no está corriendo el código

**Solución:**
1. Verifica que el Monitor Serial esté a **9600 baudios**
2. Verifica que el cable USB esté conectado
3. Verifica que el código se haya subido correctamente
4. Presiona el botón **RESET** del Arduino

### 5. Verificar que el Código se Subió

1. **Sube el código de nuevo**:
   - Sketch → Subir
   - Espera a que termine

2. **Abre el Monitor Serial** (Herramientas → Monitor Serial)

3. **Configura a 9600 baudios**

4. **Presiona RESET** en el Arduino

### 6. Verificar Conexión WiFi del Hotspot

Si usas hotspot del iPhone:

1. **Verifica que el hotspot esté activo**:
   - Configuración → Hotspot Personal
   - Debe estar "Activado"

2. **Verifica el nombre del hotspot**:
   - Es el **nombre de tu iPhone**
   - Lo puedes ver en: Configuración → General → Acerca de → Nombre

3. **Verifica la contraseña**:
   - Configuración → Hotspot Personal
   - Aparece debajo de "Permitir que otros se unan"

### 7. Debugging Paso a Paso

Agrega estos mensajes al código para debug:

```cpp
Serial.println("=== INICIANDO CONEXIÓN WIFI ===");
Serial.print("SSID configurado: ");
Serial.println(ssid);
Serial.print("Intentando conectar...");
```

Esto te ayudará a ver exactamente dónde está fallando.

## 🔍 Checklist Rápido

- [ ] SSID y contraseña correctos en el código
- [ ] Monitor Serial abierto a 9600 baudios
- [ ] Código subido correctamente al Arduino
- [ ] Hotspot/WiFi activo y funcionando
- [ ] Arduino cerca del router/hotspot (buena señal)
- [ ] WiFi es 2.4GHz (no 5GHz)

## 💡 Tip

Si nada funciona, prueba primero conectándote a una red WiFi de casa (2.4GHz) en lugar del hotspot, para asegurarte de que el Arduino funciona correctamente.

