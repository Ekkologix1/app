# Crear App Instalable para Android (.apk)

## 🎯 Objetivo

Crear un archivo `.apk` instalable para Android que no requiere cuenta de desarrollador.

## ✅ Ventajas de Android

- ✅ **No requiere cuenta de desarrollador**
- ✅ Más fácil de instalar
- ✅ No expira
- ✅ Se instala directamente en el teléfono

## 🚀 Pasos

### 1. Crear el Build

```bash
eas build --profile preview --platform android
```

### 2. Descargar el .apk

Cuando termine, EAS te dará un enlace para descargar el `.apk`.

### 3. Instalar en Android

1. **Transfiere el .apk** a tu teléfono Android
2. **Abre el archivo** desde el teléfono
3. **Permite instalación de fuentes desconocidas** si te lo pide
4. **Instala**

¡Listo! No necesitas herramientas especiales.

## 💡 Para iPhone

Si prefieres seguir con iPhone, puedes:
- Usar Expo Go (funciona perfectamente)
- O consultar con tu universidad sobre cuentas de desarrollador

