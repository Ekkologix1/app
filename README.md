# Sistema de Radar con Arduino

Aplicación móvil para iPhone que se conecta con Arduino para visualizar datos de radar en tiempo real. Proyecto universitario.

## Características

- ✅ Conexión Bluetooth con Arduino
- ✅ Visualización de radar en tiempo real (gráfico polar)
- ✅ Recepción de datos de ángulo y distancia
- ✅ Interfaz moderna con estilo radar (tema oscuro)
- ✅ Modo de prueba sin Arduino
- ✅ Diseño optimizado para iOS

## Componentes del Sistema

### Hardware Requerido
- Arduino (Uno, Nano, o compatible)
- Módulo Bluetooth (HC-05, HC-06, o similar)
- Sensor de distancia (Ultrasonido HC-SR04, LIDAR, o similar)
- Servo motor (para rotar el sensor)
- Cables y componentes de conexión

### Software
- Aplicación móvil (este proyecto)
- Código Arduino (ver `arduino/radar.ino`)

## Instalación

### 1. Instalar Dependencias de la App

```bash
npm install
```

### 2. Configurar Arduino

1. Conecta el módulo Bluetooth al Arduino según el esquema en `arduino/README.md`
2. Sube el código `arduino/radar.ino` a tu Arduino
3. Configura el módulo Bluetooth (nombre, velocidad, etc.)

### 3. Ejecutar la Aplicación

```bash
npm start
```

Luego escanea el código QR con la app Expo Go en tu iPhone.

## Uso

### Conectar con Arduino

1. **Activa Bluetooth** en tu iPhone
2. **Enciende el Arduino** con el módulo Bluetooth conectado
3. En la app, toca **"Buscar Dispositivos"**
4. Selecciona tu módulo Bluetooth (normalmente aparece como "HC-05" o "HC-06")
5. La app se conectará automáticamente

### Visualización

- **Gráfico Polar**: Muestra los objetos detectados en un radar circular
- **Datos en Tiempo Real**: Ángulo y distancia actual
- **Historial**: Los puntos detectados se mantienen en pantalla

### Formato de Datos

El Arduino debe enviar datos en el siguiente formato:
```
ANGLE,DISTANCE
```

Ejemplo:
```
45,120
90,50
135,200
```

Donde:
- `ANGLE`: Ángulo en grados (0-360)
- `DISTANCE`: Distancia en centímetros

### Modo de Prueba

Si no tienes Arduino conectado, puedes usar el modo de prueba:
1. Toca **"Agregar Dato de Prueba"** para generar datos aleatorios
2. Usa **"Limpiar Datos"** para resetear la visualización

## Estructura del Proyecto

```
miapp/
├── App.js                  # Componente principal con lógica Bluetooth
├── components/
│   └── RadarView.js        # Componente de visualización del radar
├── arduino/
│   ├── radar.ino          # Código para Arduino
│   └── README.md          # Instrucciones de conexión
├── app.json                # Configuración de Expo
├── package.json            # Dependencias del proyecto
└── README.md              # Este archivo
```

## Configuración del Hardware

### Conexiones Arduino

**Módulo Bluetooth (HC-05/HC-06):**
- VCC → 5V
- GND → GND
- TX → Pin 10 (RX del Arduino)
- RX → Pin 11 (TX del Arduino)

**Sensor Ultrasonido (HC-SR04):**
- VCC → 5V
- GND → GND
- Trig → Pin 7
- Echo → Pin 8

**Servo Motor:**
- VCC → 5V
- GND → GND
- Signal → Pin 9

### Configuración Bluetooth

Para configurar el módulo HC-05:
1. Conecta el módulo en modo AT (pin KEY a 3.3V)
2. Usa un monitor serial a 38400 baudios
3. Envía comandos AT:
   - `AT+NAME=RadarArduino` (cambiar nombre)
   - `AT+BAUD=9600` (velocidad)
   - `AT+ROLE=0` (modo esclavo)

## Desarrollo

### Dependencias Principales

- `expo-bluetooth`: Comunicación Bluetooth
- `react-native-svg`: Visualización del radar
- `expo`: Framework de React Native

### Personalización

- **Rango de distancia**: Modifica `maxDistance` en `components/RadarView.js`
- **Colores**: Ajusta los colores en los estilos de `App.js`
- **Formato de datos**: Modifica `parseRadarData()` en `App.js`

## Solución de Problemas

### No se encuentran dispositivos Bluetooth
- Verifica que Bluetooth esté activado en el iPhone
- Asegúrate de que el módulo Bluetooth esté encendido
- Verifica que el módulo no esté ya conectado a otro dispositivo

### No se reciben datos
- Verifica las conexiones del Arduino
- Comprueba que el código Arduino esté correctamente cargado
- Verifica el formato de datos (debe ser "ANGLE,DISTANCE")
- Revisa la velocidad de comunicación (baudios)

### La app se desconecta
- Verifica la alimentación del Arduino
- Comprueba la distancia entre dispositivos (máximo ~10m)
- Asegúrate de que no haya interferencias

## Construir para Producción

Para crear un build de producción:

```bash
npm install -g eas-cli
eas build --platform ios
```

**Nota**: Para publicar en la App Store necesitarás:
- Cuenta de desarrollador de Apple ($99/año)
- Mac con Xcode (para builds locales)

## Notas Importantes

- **Bluetooth en iOS**: Requiere permisos especiales y puede tener limitaciones
- **Expo Go**: Algunas funcionalidades de Bluetooth pueden requerir un build nativo
- **Desarrollo**: Si tienes problemas con Bluetooth en Expo Go, considera hacer un build de desarrollo

## Recursos

- [Documentación de Expo Bluetooth](https://docs.expo.dev/versions/latest/sdk/bluetooth/)
- [Documentación de React Native SVG](https://github.com/react-native-svg/react-native-svg)
- [Arduino Bluetooth Tutorial](https://www.arduino.cc/en/Reference/SoftwareSerial)

## Licencia

Proyecto universitario - Uso educativo
