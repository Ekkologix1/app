# Notas Importantes sobre Bluetooth en Expo

## ⚠️ Implementación Actual

La aplicación usa un **servicio de Bluetooth simulado** (`utils/BluetoothService.js`) para desarrollo. Esto permite:
- Probar la interfaz y visualización sin hardware
- Desarrollar la app completamente funcional
- Simular datos del radar en tiempo real

## 🔧 Para Conectar con Arduino Real

Para conectar con un Arduino real, necesitas reemplazar `BluetoothService.js` con una implementación real. Opciones:

### Opción 1: react-native-ble-manager (Recomendado)

1. **Instalar la librería** (ya lo hiciste ✅):
```bash
npm install react-native-ble-manager
```

2. **Instalar EAS CLI globalmente**:
```bash
npm install -g eas-cli
```

3. **Inicializar EAS en tu proyecto**:
```bash
eas init
```
   - Te pedirá crear una cuenta en Expo (es gratis)
   - Sigue las instrucciones en pantalla

4. **Configurar el perfil de desarrollo**:
   - EAS creará un archivo `eas.json` automáticamente
   - O puedes crearlo manualmente con este contenido:
```json
{
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal",
      "ios": {
        "simulator": true
      }
    }
  }
}
```

5. **Crear el Development Build**:
```bash
eas build --profile development --platform ios
```
   - ⚠️ **IMPORTANTE**: Este comando requiere una cuenta de Expo y puede tardar varios minutos
   - El build se hace en los servidores de Expo (no necesitas Mac)
   - Al finalizar, recibirás un enlace para descargar el .ipa

6. **Instalar en tu iPhone**:
   - Descarga el .ipa desde el enlace que te proporciona EAS
   - Instálalo usando herramientas como AltStore, Sideloadly, o Xcode (si tienes Mac)

7. **Reemplazar** `utils/BluetoothService.js` con implementación usando BLE Manager

### Opción 2: react-native-bluetooth-serial-next

Para módulos Bluetooth Serial (HC-05, HC-06):

1. **Instalar**:
```bash
npm install react-native-bluetooth-serial-next
```

2. **Crear build nativo** (requiere Expo bare workflow)

### Opción 3: Usar WiFi/HTTP (Alternativa)

Si Bluetooth presenta problemas, puedes modificar el proyecto para usar comunicación WiFi:

1. Conecta el Arduino a un módulo ESP8266 o ESP32
2. Crea un servidor web en el Arduino
3. La app hace peticiones HTTP para obtener datos

## Implementación Actual

La implementación actual usa `expo-bluetooth`. Si necesitas ajustar la comunicación:

### Formato de Datos Esperado

El Arduino debe enviar:
```
ANGLE,DISTANCE\n
```

Ejemplo:
```
0,120
2,115
4,110
...
```

### Ajustar la Recepción de Datos

En `App.js`, la función `startReceivingData()` necesita ser implementada según tu módulo Bluetooth específico. 

Para módulos HC-05/HC-06, típicamente:
- Servicio UUID: Varía según el módulo
- Característica UUID: Varía según el módulo

Puedes usar herramientas como "LightBlue" (iOS) para descubrir los UUIDs de tu módulo.

## Testing sin Arduino

Usa el "Modo de Prueba" en la app para:
- Verificar que la visualización funciona
- Probar la interfaz
- Desarrollar sin hardware

## Próximos Pasos

1. **Probar con Expo Go**: Intenta primero con Expo Go
2. **Si falla**: Crea un Development Build
3. **Ajustar UUIDs**: Si usas un módulo Bluetooth específico, ajusta los UUIDs en el código
4. **Testing**: Prueba la conexión con el Arduino antes de la presentación

## Recursos

- [Expo Development Builds](https://docs.expo.dev/development/introduction/)
- [React Native Bluetooth](https://github.com/innoveit/react-native-ble-manager)
- [Arduino Bluetooth Tutorial](https://create.arduino.cc/projecthub/electropeak/getting-started-with-hc-05-bluetooth-module-arduino-tutorial-390e5f)

