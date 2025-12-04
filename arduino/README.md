# Código Arduino para Sistema de Radar

Este directorio contiene el código necesario para programar el Arduino que controla el radar.

## Componentes Necesarios

1. **Arduino Uno/Nano** (o compatible)
2. **Módulo Bluetooth HC-05 o HC-06**
3. **Sensor Ultrasonido HC-SR04**
4. **Servo Motor SG90** (o similar)
5. **Resistencias** (para el módulo Bluetooth si es necesario)
6. **Cables jumper**

## Esquema de Conexiones

### Módulo Bluetooth (HC-05/HC-06)

```
HC-05/HC-06    →    Arduino
─────────────────────────────
VCC            →    5V
GND            →    GND
TX             →    Pin 10 (RX)
RX             →    Pin 11 (TX) [con divisor de voltaje]
```

**Nota**: El pin RX del módulo Bluetooth funciona a 3.3V, mientras que el Arduino envía 5V. 
Si tu módulo no tiene protección interna, usa un divisor de voltaje:
- Resistencia 1kΩ entre Arduino Pin 11 y RX del módulo
- Resistencia 2kΩ entre RX del módulo y GND

### Sensor Ultrasonido (HC-SR04)

```
HC-SR04        →    Arduino
─────────────────────────────
VCC            →    5V
GND            →    GND
Trig           →    Pin 7
Echo           →    Pin 8
```

### Servo Motor

```
Servo          →    Arduino
─────────────────────────────
Cable Rojo     →    5V
Cable Negro    →    GND
Cable Amarillo →    Pin 9
```

## Instalación

1. **Instalar la librería Servo** (si no está instalada):
   - Abre el IDE de Arduino
   - Ve a Sketch → Incluir Librería → Administrar Librerías
   - Busca "Servo" e instálala

2. **Cargar el código**:
   - Abre `radar.ino` en el IDE de Arduino
   - Selecciona tu placa: Herramientas → Placa → Arduino Uno (o la que uses)
   - Selecciona el puerto: Herramientas → Puerto → (tu puerto COM)
   - Sube el código: Sketch → Subir

3. **Verificar funcionamiento**:
   - Abre el Monitor Serial (Herramientas → Monitor Serial)
   - Configura a 9600 baudios
   - Deberías ver mensajes como: "Angulo: 0° - Distancia: XX cm"

## Configuración del Módulo Bluetooth

### Para HC-05:

1. **Modo AT**:
   - Conecta el pin KEY del HC-05 a 3.3V antes de encender
   - El LED parpadeará cada 2 segundos (modo AT)

2. **Comandos AT** (en Monitor Serial a 38400 baudios):
   ```
   AT              // Respuesta: OK
   AT+NAME=RadarArduino    // Cambiar nombre
   AT+BAUD=9600    // Velocidad (9600, 19200, 38400, etc.)
   AT+ROLE=0       // Modo esclavo
   AT+RESET        // Reiniciar
   ```

3. **Desconecta KEY** y reinicia el módulo

### Para HC-06:

Similar al HC-05, pero algunos comandos pueden variar. Consulta la documentación de tu módulo.

## Personalización

### Ajustar Rango de Ángulo

En `radar.ino`, modifica:
```cpp
const int minAngle = 0;   // Ángulo mínimo
const int maxAngle = 180; // Ángulo máximo
```

### Ajustar Velocidad de Escaneo

```cpp
const int stepAngle = 2;   // Grados por paso (mayor = más rápido)
const int delayTime = 15;  // Delay entre mediciones (ms)
```

### Usar Filtrado de Distancia

Para mayor precisión, puedes usar la función `measureDistanceFiltered()`:
```cpp
long distance = measureDistanceFiltered(5);  // Promedia 5 muestras
```

## Solución de Problemas

### El servo no se mueve
- Verifica las conexiones de alimentación (5V y GND)
- Comprueba que el pin 9 esté correctamente conectado
- Verifica que la librería Servo esté instalada

### No se detecta distancia
- Verifica las conexiones del sensor (Trig y Echo)
- Asegúrate de que el sensor tenga buena alimentación
- Comprueba que no haya objetos muy cerca o muy lejos (2-400 cm)

### Bluetooth no funciona
- Verifica la velocidad de comunicación (debe ser 9600 baudios)
- Comprueba las conexiones TX/RX (están cruzadas)
- Verifica el divisor de voltaje si es necesario
- Asegúrate de que el módulo esté en modo esclavo

### Datos no llegan a la app
- Verifica el formato de datos: debe ser "ANGLE,DISTANCE" (ej: "45,120")
- Comprueba que el módulo Bluetooth esté emparejado
- Verifica que la app esté buscando el dispositivo correcto

## Mejoras Opcionales

1. **Agregar más sensores**: Puedes agregar múltiples sensores para mayor cobertura
2. **Filtrado avanzado**: Implementar filtros Kalman para suavizar los datos
3. **Almacenamiento**: Guardar datos en una SD card
4. **LED indicador**: Agregar LED que indique cuando se detecta un objeto
5. **Modo manual**: Permitir control manual del servo desde la app

## Referencias

- [Documentación Arduino Servo](https://www.arduino.cc/reference/en/libraries/servo/)
- [HC-SR04 Datasheet](https://components101.com/ultrasonic-sensor-working-pinout-datasheet)
- [HC-05 Bluetooth Module](https://components101.com/wireless/hc-05-bluetooth-module-pinout-datasheet)




