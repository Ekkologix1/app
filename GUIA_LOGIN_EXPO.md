# Guía: Iniciar Sesión en Expo desde la Terminal

## 🚀 Método Rápido

### Para EAS (Expo Application Services) - Recomendado

```bash
eas login
```

Este comando:
- Te pedirá tu **email** y **contraseña** de Expo
- Si no tienes cuenta, te dará la opción de crearla (es gratis)
- Guardará tu sesión automáticamente

### Para Expo CLI Tradicional

```bash
npx expo login
```

O si tienes Expo CLI instalado globalmente:

```bash
expo login
```

## 📋 Pasos Detallados

### Paso 1: Abre tu Terminal

- **PowerShell** o **CMD** en Windows
- **Terminal** en Mac/Linux

### Paso 2: Navega a tu Proyecto (si es necesario)

```bash
cd C:\Users\summe\app
```

### Paso 3: Ejecuta el Comando de Login

#### Opción A: Usando EAS CLI (Recomendado para builds)

```bash
eas login
```

**Si no tienes EAS CLI instalado**, instálalo primero:

```bash
npm install -g eas-cli
```

#### Opción B: Usando Expo CLI

```bash
npx expo login
```

### Paso 4: Ingresa tus Credenciales

El comando te pedirá:

1. **Email**: Tu dirección de correo electrónico
2. **Contraseña**: Tu contraseña de Expo

**Si no tienes cuenta:**
- El comando te dará la opción de crear una cuenta nueva
- Es **gratis** y solo toma unos minutos
- Puedes crear la cuenta directamente desde la terminal

### Paso 5: Verifica que Funcionó

Después de iniciar sesión, puedes verificar con:

```bash
eas whoami
```

O:

```bash
npx expo whoami
```

Esto mostrará el email con el que estás logueado.

## 🔍 Verificar si Ya Estás Logueado

Para ver si ya tienes una sesión activa:

```bash
eas whoami
```

Si estás logueado, verás tu email. Si no, verás un mensaje indicando que no estás autenticado.

## 🚪 Cerrar Sesión

Si necesitas cerrar sesión:

```bash
eas logout
```

O:

```bash
npx expo logout
```

## 💡 Notas Importantes

### ¿Cuándo Usar `eas login` vs `npx expo login`?

- **`eas login`**: Usa este si vas a hacer builds con EAS (crear archivos .ipa o .apk)
- **`npx expo login`**: Usa este si solo vas a usar Expo Go para desarrollo

### ¿Necesitas una Cuenta?

- **Sí**, necesitas una cuenta de Expo para:
  - Crear builds con EAS
  - Publicar apps
  - Usar ciertas funciones avanzadas

- **No**, necesitas una cuenta para:
  - Usar Expo Go en modo desarrollo básico
  - Probar la app localmente

### Crear Cuenta Gratis

Si no tienes cuenta, puedes:
1. Crearla desde el comando `eas login` (te dará la opción)
2. O visitar: [expo.dev/signup](https://expo.dev/signup)

## 🆘 Solución de Problemas

### Error: "Command not found"

**Para EAS CLI:**
```bash
npm install -g eas-cli
```

**Para Expo CLI:**
```bash
npm install -g @expo/cli
```

### Error: "Invalid credentials"

- Verifica que tu email y contraseña sean correctos
- Si olvidaste tu contraseña, puedes restablecerla en [expo.dev](https://expo.dev)

### Error: "Network error"

- Verifica tu conexión a internet
- Intenta de nuevo después de unos minutos

## ✅ Después del Login

Una vez que estés logueado, podrás:

- ✅ Crear builds: `eas build --platform ios`
- ✅ Publicar apps: `eas update`
- ✅ Configurar credenciales: `eas credentials`
- ✅ Ver tus proyectos: `eas project:info`

## 📚 Recursos

- [Documentación de EAS CLI](https://docs.expo.dev/build/setup/)
- [Crear cuenta de Expo](https://expo.dev/signup)

