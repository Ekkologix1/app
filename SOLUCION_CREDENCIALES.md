# Solución: Error de Credenciales Apple Developer

## 🔴 Problema

EAS Build está intentando autenticarse con el Apple Developer Portal, pero no tienes una cuenta de desarrollador ($99/año).

Error que ves:
```
Authentication with Apple Developer Portal failed!
You are not registered as an Apple Developer.
```

## ✅ Solución: Usar Credenciales Locales

Hay dos formas de resolver esto:

### Opción 1: Configurar Credenciales Manualmente (Recomendado)

1. **Configurar las credenciales antes del build**:
```bash
eas credentials
```

2. **Selecciona**:
   - Platform: `iOS`
   - Action: `Set up credentials`
   - Profile: `development`

3. **Cuando te pregunte sobre las credenciales**:
   - Selecciona **"Set up credentials locally"** o **"I want to provide my own credentials"**
   - Ingresa tu **Apple ID personal** (no necesitas cuenta de desarrollador)
   - EAS creará certificados temporales usando tu Apple ID

4. **Luego ejecuta el build**:
```bash
eas build --profile development --platform ios
```

### Opción 2: Ya Configurado en eas.json

Ya actualicé tu `eas.json` para usar credenciales locales. Ahora intenta:

```bash
eas credentials
```

Y sigue las instrucciones para configurar con tu Apple ID personal.

### Opción 3: Usar Build Local (Solo si tienes Mac)

Si tienes acceso a una Mac:

```bash
eas build --profile development --platform ios --local
```

Esto compila localmente y no requiere autenticación con el portal.

## 📋 Pasos Detallados

### Paso 1: Limpiar Credenciales Anteriores (si es necesario)

```bash
eas credentials
```

Selecciona:
- Platform: `iOS`
- Action: `Remove credentials`
- Profile: `development`

### Paso 2: Configurar Nuevas Credenciales

```bash
eas credentials
```

Selecciona:
- Platform: `iOS`
- Action: `Set up credentials`
- Profile: `development`

Cuando te pregunte:
- **"How would you like to upload your credentials?"**
  → Selecciona: **"Set up credentials locally"** o **"I want to provide my own"**

- **"What would you like to do?"**
  → Selecciona: **"Set up a new Apple ID"** o **"Use existing Apple ID"**

- Ingresa tu **Apple ID personal** (email de iCloud)
- Ingresa tu **contraseña**
- Si tienes 2FA, ingresa el código de verificación

### Paso 3: Crear el Build

```bash
eas build --profile development --platform ios
```

Ahora debería usar las credenciales locales que configuraste.

## 🔧 Si Sigue Fallando

### Alternativa: Usar Expo Development Build sin EAS

Si EAS sigue dando problemas, puedes usar una alternativa:

1. **Instalar Expo CLI**:
```bash
npm install -g @expo/cli
```

2. **Crear build de desarrollo local** (requiere Mac):
```bash
npx expo run:ios
```

### O usar React Native CLI directamente

Si tienes problemas con Expo, puedes migrar a React Native CLI puro, pero es más complejo.

## 💡 Nota Importante

El archivo `eas.json` ya está configurado con:
```json
"credentialsSource": "local"
```

Esto le dice a EAS que use credenciales locales en lugar de intentar autenticarse con el portal de desarrollador.

## 🆘 Si Nada Funciona

Como última opción, puedes:

1. **Usar el modo de prueba** de la app (sin Bluetooth real)
2. **Presentar el proyecto** mostrando la interfaz y explicando que el Bluetooth requiere un build nativo
3. **Usar un emulador Android** si tienes acceso (Android es más permisivo con Bluetooth)

## 📚 Recursos

- [EAS Credentials Documentation](https://docs.expo.dev/app-signing/managed-credentials/)
- [EAS Build Local](https://docs.expo.dev/build/local-builds/)




