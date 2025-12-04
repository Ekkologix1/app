# Guía: Crear App Instalable para iPhone

## 🎯 Objetivo

Crear un archivo `.ipa` (equivalente al APK de Android) que puedas instalar directamente en tu iPhone sin necesidad de Expo Go ni código.

## 📋 Requisitos

- ✅ Cuenta de Expo (gratis) - ya la tienes
- ✅ EAS CLI instalado
- ⚠️ **Para instalarlo**: Necesitarás herramientas como Sideloadly o AltStore

## 🚀 Pasos para Crear el .ipa

### Paso 1: Asegúrate de estar en el proyecto

```bash
cd C:\Users\nicol\OneDrive\Desktop\app
```

### Paso 2: Instalar EAS CLI (si no lo tienes)

```bash
npm install -g eas-cli
```

### Paso 3: Iniciar Sesión en Expo

```bash
eas login
```

### Paso 4: Crear el Build para iPhone

Para crear un archivo `.ipa` que puedas instalar:

```bash
eas build --profile preview --platform ios
```

Este comando:
- Compilará la app en los servidores de Expo
- Creará un archivo `.ipa` instalable
- Te dará un enlace para descargarlo (puede tardar 15-30 minutos)

### Paso 5: Durante el Build

EAS te pedirá:
1. **Credenciales de Apple**: 
   - Puedes usar tu **Apple ID personal** (gratis)
   - O una cuenta de desarrollador ($99/año) si la tienes

2. **Configuración**: 
   - Sigue las instrucciones en pantalla
   - Acepta las opciones por defecto si no estás seguro

### Paso 6: Descargar el .ipa

Cuando termine el build:
1. EAS te dará un **enlace para descargar**
2. Descarga el archivo `.ipa`
3. Guárdalo en tu computadora

## 📱 Instalar el .ipa en tu iPhone

### Opción 1: Sideloadly (Recomendado para Windows)

1. **Descarga Sideloadly**: [sideloadly.io](https://sideloadly.io)
2. **Instálalo** en tu computadora Windows
3. **Conecta tu iPhone** por USB
4. **Abre Sideloadly**
5. **Arrastra el archivo .ipa** a Sideloadly
6. **Selecciona tu iPhone**
7. **Ingresa tu Apple ID** (se usa solo para firmar, no se guarda)
8. **Presiona "Start"**
9. **Espera** a que termine la instalación

### Opción 2: AltStore (Requiere instalación previa)

1. **Descarga AltStore** en tu iPhone desde [altstore.io](https://altstore.io)
2. **Abre AltStore** en el iPhone
3. **Toca "+" → "From Files"**
4. **Selecciona el archivo .ipa** (necesitas transferirlo al iPhone primero)
5. **Espera** a que instale

### Opción 3: Xcode (Solo si tienes Mac)

1. **Abre Xcode**
2. **Window → Devices and Simulators**
3. **Arrastra el .ipa** a tu iPhone

## ⚠️ Importante: Confiar en el Desarrollador

La primera vez que abres la app:

1. Ve a **Configuración → General → Gestión de VPN y Dispositivos**
2. Toca el perfil de desarrollador (tu Apple ID o Expo)
3. Toca **"Confiar en [desarrollador]"**

## 🔄 Renovación

- Los builds con Apple ID personal **expiran después de 7 días**
- Para renovar, simplemente crea un nuevo build
- O reinstala el .ipa antes de que expire

## 💡 Alternativas Más Fáciles

### Para Uso Personal: Expo Go

Si solo necesitas usar la app tú mismo, **Expo Go es más fácil**:
- No requiere builds
- No expira
- Actualización instantánea

### Para Demostración: Build Preview

El build preview es perfecto para:
- ✅ Presentaciones universitarias
- ✅ Demostraciones
- ✅ Testing antes de publicar

## 📚 Comandos Útiles

```bash
# Ver builds en progreso
eas build:list

# Ver detalles de un build
eas build:view [BUILD_ID]

# Cancelar un build
eas build:cancel [BUILD_ID]
```

## 🎯 Resumen Rápido

1. ```bash
   eas build --profile preview --platform ios
   ```
2. Espera 15-30 minutos
3. Descarga el .ipa
4. Instálalo con Sideloadly
5. ¡Listo!

¿Quieres que te guíe paso a paso para crear el build ahora?

