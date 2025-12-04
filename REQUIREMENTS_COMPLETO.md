# Requerimientos del Sistema

## Software Necesario

### 1. Node.js (incluye npm)
- Descarga: https://nodejs.org/
- Versión recomendada: 18.x o superior
- Verificar: `node --version` y `npm --version`

### 2. Expo CLI (opcional, se puede usar con npx)
```bash
npm install -g expo-cli
```

## Dependencias del Proyecto (package.json)

Las dependencias se instalan automáticamente con:
```bash
npm install
```

Lista de dependencias:
- expo@~54.0.0
- expo-status-bar@~3.0.8
- react@19.1.0
- react-native@0.81.5
- react-native-safe-area-context@~5.6.0
- react-native-screens@~4.16.0
- react-native-svg@15.12.1

DevDependencies:
- @babel/core@^7.25.0
- babel-preset-expo@~54.0.0

## Para el Arduino (Hardware)

### Software:
- Arduino IDE: https://www.arduino.cc/en/software

### Librerías necesarias:
- Servo.h (incluida en Arduino IDE)
- WiFiS3.h (para Arduino Uno R4 WiFi - incluida)

### Hardware:
- Arduino Uno R4 WiFi
- Sensor Ultrasonido HC-SR04
- Servo Motor

## Dispositivo Móvil

- iPhone o Android con Expo Go instalado
- Descarga: App Store / Google Play Store

## Comandos de Instalación Rápida

```bash
# 1. Instalar Node.js desde https://nodejs.org/

# 2. Clonar/copiar el proyecto

# 3. Instalar dependencias
npm install

# 4. Iniciar el proyecto
npm start
# o
npx expo start
```

