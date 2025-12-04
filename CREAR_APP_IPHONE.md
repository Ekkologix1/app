# 📱 Crear App Instalable para iPhone

## 🎯 Objetivo

Crear un archivo `.ipa` que puedas instalar directamente en tu iPhone sin necesidad de Expo Go.

## ⚠️ Importante

- **No necesitas cuenta de desarrollador** para un build de preview
- El archivo `.ipa` expira después de 7 días (con Apple ID personal)
- Puedes crear nuevos builds cuando quieras

## 🚀 Pasos

### 1. Instalar EAS CLI (si no lo tienes)

```bash
npm install -g eas-cli
```

### 2. Iniciar Sesión

```bash
eas login
```

### 3. Crear el Build

```bash
eas build --profile preview --platform ios
```

**Esto puede tardar 15-30 minutos**. EAS compilará tu app en sus servidores.

### 4. Cuando Termine

EAS te dará un enlace para descargar el archivo `.ipa`. Descárgalo.

### 5. Instalar en tu iPhone

Usa **Sideloadly** (para Windows):

1. Descarga desde [sideloadly.io](https://sideloadly.io)
2. Instálalo
3. Conecta tu iPhone por USB
4. Arrastra el `.ipa` a Sideloadly
5. Ingresa tu Apple ID (solo para firmar)
6. Presiona "Start"

## 📋 Checklist

- [ ] EAS CLI instalado
- [ ] Logueado en Expo (`eas login`)
- [ ] Build creado (`eas build --profile preview --platform ios`)
- [ ] Archivo .ipa descargado
- [ ] Sideloadly instalado
- [ ] App instalada en iPhone

## 💡 Tips

- Guarda el enlace del .ipa por si necesitas reinstalar
- El build tarda ~20 minutos
- Puedes crear múltiples builds sin costo

¿Quieres que te guíe para crear el build ahora?

