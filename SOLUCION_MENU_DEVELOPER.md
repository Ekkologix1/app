# Solución: No Se Abre el Menú de Desarrollador en Expo Go

## 🔄 Formas de Abrir el Menú de Desarrollador

### Método 1: Agitar el Teléfono (Shake Gesture)

1. **Abre Expo Go**
2. **Agita el iPhone vigorosamente** (de lado a lado)
3. Debería aparecer el menú

**Nota**: A veces necesitas agitar más fuerte o varias veces.

### Método 2: Tocar con 3 Dedos

1. **Abre Expo Go**
2. **Toca la pantalla con 3 dedos** al mismo tiempo
3. Debería aparecer el menú

### Método 3: Desde la Configuración del iPhone

1. Ve a **Configuración → Accesibilidad → Tocar**
2. Activa **"Agitar para deshacer"** si está desactivado
3. Vuelve a Expo Go e intenta agitar de nuevo

### Método 4: Cerrar y Abrir la App

Si no puedes abrir el menú, simplemente:

1. **Cierra Expo Go completamente**:
   - Desliza hacia arriba desde la parte inferior
   - Encuentra Expo Go
   - Desliza hacia arriba para cerrarlo

2. **Abre Expo Go de nuevo**

3. **Escanea el código QR** de nuevo desde la terminal

Esto recargará la app con los cambios más recientes.

## 🔄 Otras Formas de Recargar la App

### Opción 1: Desde el QR Code

1. **En la terminal**, deberías ver un código QR
2. **Escanéalo de nuevo** con Expo Go
3. La app se recargará

### Opción 2: Desde la App Expo Go

1. **Abre Expo Go**
2. **Desliza hacia abajo** en la lista de proyectos recientes
3. **Toca tu proyecto** (debería aparecer en "Recently opened")
4. Se recargará automáticamente

### Opción 3: Verificar que la App Esté Conectada

1. En la terminal, verifica que diga algo como:
   ```
   › Metro waiting on exp://...
   ```
2. Si no ves esto, el servidor no está corriendo
3. Reinicia el servidor con `npm start`

## 🐛 Si Nada Funciona

### Verificar Conexión

1. Asegúrate de que tu iPhone esté en la **misma red WiFi** que tu computadora
2. O usa **datos móviles** si el hotspot está activo

### Reiniciar Todo

1. **En la terminal**, presiona `Ctrl + C` para detener el servidor
2. **Cierra Expo Go** completamente
3. **Reinicia el servidor**:
   ```bash
   npm start
   ```
4. **Escanea el código QR** de nuevo
5. **Espera a que cargue** completamente

## ✅ Verificación

Después de recargar, deberías ver:

1. **Título**: "Sistema de Radar"
2. **Estado**: "Desconectado"
3. **Sección "Conexión WiFi"** con:
   - Campo de texto para la IP
   - Botón "📡 Conectar al Arduino"

## 💡 Tip

Si después de todo esto aún no ves el campo de IP, puede ser que:
- La app no se haya actualizado (cierra y abre de nuevo)
- Hay un error en el código (revisa la terminal por errores)
- Necesitas esperar un poco más a que cargue

## 📱 Método Más Confiable

El método más confiable es:

1. **Cerrar Expo Go** completamente
2. **Reabrir Expo Go**
3. **Escanear el código QR** de nuevo
4. **Esperar 10-15 segundos** a que cargue completamente

Esto garantiza que tengas la versión más reciente del código.

