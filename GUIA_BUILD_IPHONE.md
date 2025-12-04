# Guía: Crear App para iPhone (Instalable sin Código)

## 📱 Opciones para iPhone

Para iPhone, hay dos formas principales de crear una app instalable:

### Opción 1: EAS Build (Recomendado) ⭐

Crea un archivo `.ipa` que puedes instalar directamente.

### Opción 2: TestFlight (Requiere cuenta de desarrollador)

Para distribución más amplia.

## 🚀 Crear Build con EAS (Opción 1)

### Paso 1: Instalar EAS CLI

```bash
npm install -g eas-cli
```

### Paso 2: Iniciar Sesión

```bash
eas login
```

(Si no tienes cuenta, te pedirá crearla - es gratis)

### Paso 3: Configurar el Proyecto

Ya tienes `eas.json` configurado. Solo necesitas actualizar el perfil para producción.

### Paso 4: Crear el Build

Para crear un archivo `.ipa` instalable:

```bash
eas build --profile preview --platform ios
```

O para producción:

```bash
eas build --platform ios
```

### Paso 5: Descargar e Instalar

1. EAS te dará un enlace cuando termine
2. Descarga el archivo `.ipa`
3. Instálalo usando:
   - **Sideloadly** (Windows) - [sideloadly.io](https://sideloadly.io)
   - **AltStore** (Mac/Windows) - [altstore.io](https://altstore.io)

## ⚠️ Importante para iPhone

- Los archivos `.ipa` expiran después de 7 días (con Apple ID personal)
- Necesitas confiar en el desarrollador en Configuración → General → Gestión de VPN y Dispositivos
- Para builds permanentes, necesitas cuenta de desarrollador ($99/año)

## 📋 Alternativa: Usar Expo Go (Más Fácil)

Si solo quieres usar la app tú mismo, puedes seguir usando Expo Go. La app funciona perfectamente allí.

## 🎯 Recomendación

Para un proyecto universitario:
- **Para pruebas**: Usa Expo Go (ya funciona)
- **Para presentación/demo**: Crea un build con EAS
- **Para distribución**: Considera TestFlight (requiere cuenta desarrollador)

