# Guía Completa: Crear Development Build con EAS

Esta guía te explica paso a paso cómo crear un build de desarrollo para probar Bluetooth en tu iPhone.

## ⚠️ Requisitos Previos

- Cuenta de Expo (gratis) - puedes crearla durante el proceso
- iPhone físico (los builds de desarrollo no funcionan en simulador para Bluetooth)
- Conexión a internet estable

## Paso 1: Instalar EAS CLI

Abre tu terminal y ejecuta:

```bash
npm install -g eas-cli
```

Verifica la instalación:
```bash
eas --version
```

## Paso 2: Iniciar Sesión en Expo

```bash
eas login
```

Si no tienes cuenta, te pedirá crearla. Es gratis y solo toma unos minutos.

## Paso 3: Inicializar EAS en tu Proyecto

Desde la carpeta de tu proyecto (`C:\Users\nicol\OneDrive\Desktop\app`):

```bash
eas init
```

Esto te hará algunas preguntas:
- **¿Qué plataforma?** → Selecciona `iOS` (o `all` si quieres ambas)
- **¿Quieres crear un proyecto en Expo?** → Sí (si no tienes uno)

## Paso 4: Configurar eas.json

EAS debería crear automáticamente un archivo `eas.json`. Si no, créalo manualmente:

```json
{
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal",
      "ios": {
        "simulator": false
      }
    },
    "preview": {
      "distribution": "internal",
      "ios": {
        "simulator": false
      }
    },
    "production": {
      "ios": {
        "simulator": false
      }
    }
  }
}
```

## Paso 5: Crear el Build

**IMPORTANTE**: Este paso puede tardar 10-30 minutos y requiere conexión a internet.

```bash
eas build --profile development --platform ios
```

### Durante el proceso:

1. **Te pedirá confirmar** algunos detalles del proyecto
2. **Subirá tu código** a los servidores de Expo
3. **Compilará la app** en la nube
4. **Te dará un enlace** para descargar el .ipa cuando termine

### Ejemplo de salida:
```
✔ Build finished
📦 Build artifact: https://expo.dev/artifacts/...
```

## Paso 6: Instalar en tu iPhone

### Opción A: Usando Expo Go (No funciona para módulos nativos)
❌ No aplica - necesitas el build nativo

### Opción B: Usando AltStore (Recomendado - Gratis)

1. **Instala AltStore** en tu iPhone desde [altstore.io](https://altstore.io)
2. **Descarga el .ipa** desde el enlace que te dio EAS
3. **Abre AltStore** → My Apps → + → selecciona el .ipa
4. **Espera a que instale**

### Opción C: Usando Sideloadly (Windows)

1. **Descarga Sideloadly** desde [sideloadly.io](https://sideloadly.io)
2. **Conecta tu iPhone** por USB
3. **Abre Sideloadly** → selecciona el .ipa → tu iPhone
4. **Ingresa tu Apple ID** (se usa solo para firmar, no se guarda)
5. **Instala**

### Opción D: Usando Xcode (Solo si tienes Mac)

1. **Abre Xcode**
2. **Window** → **Devices and Simulators**
3. **Selecciona tu iPhone**
4. **Arrastra el .ipa** a la lista de apps instaladas

## Paso 7: Confiar en el Desarrollador (Primera vez)

La primera vez que abres la app:

1. Ve a **Configuración** → **General** → **Gestión de VPN y Dispositivos**
2. Toca el perfil de desarrollador (tu Apple ID o Expo)
3. Toca **Confiar en [desarrollador]**

## Paso 8: Ejecutar la App

1. **Abre la app** en tu iPhone
2. **Conecta tu iPhone** a la misma red WiFi que tu computadora
3. **En tu computadora**, ejecuta:
   ```bash
   npm start
   ```
4. **En la app**, debería conectarse automáticamente al servidor de desarrollo

## ⚡ Comandos Rápidos

```bash
# Ver builds en progreso
eas build:list

# Ver detalles de un build
eas build:view [BUILD_ID]

# Cancelar un build
eas build:cancel [BUILD_ID]

# Ver logs en tiempo real
eas build --profile development --platform ios --local
```

## 🔧 Solución de Problemas

### Error: "No se encontró eas.json"
→ Ejecuta `eas init` primero

### Error: "No estás autenticado"
→ Ejecuta `eas login`

### Error: "Build failed"
→ Revisa los logs que te muestra EAS. Comúnmente es por:
- Dependencias faltantes
- Errores de sintaxis
- Configuración incorrecta

### La app no se instala
→ Verifica que confiaste en el desarrollador (Paso 7)

### Bluetooth no funciona
→ Asegúrate de haber reemplazado `BluetoothService.js` con la implementación real de BLE Manager

## 💡 Tips

- Los builds de desarrollo expiran después de ~7 días (iOS)
- Puedes crear múltiples builds sin costo adicional
- El primer build tarda más, los siguientes son más rápidos
- Guarda el enlace del .ipa por si necesitas reinstalar

## 📚 Recursos

- [Documentación oficial de EAS Build](https://docs.expo.dev/build/introduction/)
- [Guía de Development Builds](https://docs.expo.dev/development/introduction/)
- [AltStore - Instalación de apps](https://altstore.io)




