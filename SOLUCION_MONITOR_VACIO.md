# Solución: Monitor Serial Vacío

## 🔴 Problema

El Monitor Serial está vacío, no aparece ningún mensaje.

## ✅ Soluciones

### 1. Reiniciar el Arduino

**Presiona el botón RESET** en tu Arduino UNO R4 WiFi:
- Busca el botón pequeño cerca del conector USB
- Presiónalo una vez
- Observa el Monitor Serial

### 2. Verificar que el Código se Subió

1. **En el IDE de Arduino**, verifica:
   - ¿Apareció "Done uploading" o "Subida completada"?
   - ¿Hubo algún error durante la subida?

2. **Si hubo errores**, revisa:
   - Que la placa seleccionada sea "Arduino UNO R4 WiFi"
   - Que el puerto sea COM5
   - Que todas las librerías estén instaladas

### 3. Verificar el Puerto Serial

1. **En el IDE de Arduino**, ve a:
   - Herramientas → Puerto
   - Verifica que esté seleccionado **COM5**
   - Si no aparece COM5, desconecta y vuelve a conectar el cable USB

### 4. Probar con Código de Prueba Simple

Crea un nuevo sketch de prueba para verificar que el serial funciona:

```cpp
void setup() {
  Serial.begin(9600);
  delay(2000);  // Esperar 2 segundos
  Serial.println("=== PRUEBA SERIAL ===");
  Serial.println("Si ves esto, el serial funciona!");
}

void loop() {
  Serial.println("Loop ejecutándose...");
  delay(1000);
}
```

1. **Sube este código de prueba**
2. **Abre el Monitor Serial** (9600 baud)
3. **Presiona RESET** en el Arduino
4. **Deberías ver mensajes** cada segundo

Si esto funciona, el problema está en el código principal.

### 5. Verificar el Código Principal

El problema puede ser que el código se queda esperando en:

```cpp
while (!Serial) {
  ; // Esperar a que se conecte el puerto serial
}
```

**Solución**: Comentar esta línea temporalmente o agregar un timeout:

```cpp
unsigned long startTime = millis();
while (!Serial && (millis() - startTime < 3000)) {
  ; // Esperar máximo 3 segundos
}
```

### 6. Verificar Librería WiFiS3

Para Arduino UNO R4 WiFi, la librería puede ser diferente. Verifica:

1. **Herramientas → Administrar Librerías**
2. Busca **"WiFiS3"** o **"WiFi"**
3. Instálala si no está instalada

### 7. Revisar Errores de Compilación

Antes de subir, verifica:
- ¿Se compiló sin errores?
- ¿Aparecieron warnings importantes?

## 🔍 Pasos de Diagnóstico

### Paso 1: Verificar Conexión
1. Verifica que el cable USB esté bien conectado
2. Verifica que aparezca "Arduino UNO R4 WiFi on COM5"
3. Si no aparece, desconecta y vuelve a conectar

### Paso 2: Código de Prueba
1. Usa el código de prueba simple de arriba
2. Si funciona, el problema está en el código principal
3. Si no funciona, puede ser un problema de hardware/conexión

### Paso 3: Verificar Librerías
1. Verifica que WiFiS3 esté instalada
2. Verifica que Servo.h esté disponible (viene por defecto)

## 💡 Tip Rápido

A veces el Monitor Serial necesita un "empujón":

1. **Cierra el Monitor Serial**
2. **Abre el Monitor Serial de nuevo**
3. **Presiona RESET** en el Arduino
4. **Espera 2-3 segundos**

Esto a veces resuelve problemas de sincronización.

