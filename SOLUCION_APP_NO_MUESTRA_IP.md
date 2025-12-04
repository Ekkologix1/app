# Solución: La App No Muestra el Campo de IP

## 🔄 Solución Rápida: Recargar la App

### Opción 1: Recargar en Expo Go

1. **En tu iPhone, en la app Expo Go:**
   - Agita el teléfono (shake gesture)
   - O toca con 3 dedos en la pantalla
   - Se abrirá el menú de desarrollador

2. **Selecciona "Reload"** o "Recargar"

3. **Espera a que se recargue** la app

### Opción 2: Cerrar y Abrir de Nuevo

1. **Cierra completamente Expo Go:**
   - En iPhone: Desliza hacia arriba desde la parte inferior
   - Encuentra Expo Go
   - Desliza hacia arriba para cerrarlo

2. **Abre Expo Go de nuevo**

3. **Escanea el código QR otra vez**

### Opción 3: Limpiar Caché

1. **En Expo Go, agita el teléfono**

2. **Selecciona "Clear cache"** o "Limpiar caché"

3. **Recarga la app**

## 🔍 Verificar que el Código Esté Actualizado

### Paso 1: Verificar en la Terminal

En tu computadora, asegúrate de que el servidor esté corriendo:

```bash
npm start
```

Deberías ver algo como:
```
› Metro waiting on exp://192.168.x.x:8081
```

### Paso 2: Verificar en Expo Go

1. **Abre Expo Go en tu iPhone**
2. **Verifica que esté conectado** al mismo servidor
3. **Si no está conectado**, escanea el código QR de nuevo

## 🐛 Si Sigue Sin Funcionar

### Verificar Errores en la Consola

1. **En Expo Go, agita el teléfono**
2. **Selecciona "Show Dev Menu"**
3. **Toca "Debug Remote JS"** o "Debug"
4. **Revisa si hay errores** en la consola

### Verificar que el Código Esté Correcto

Abre `App.js` y verifica que tenga esta sección:

```javascript
{/* Controles de WiFi */}
<View style={styles.section}>
  <Text style={styles.sectionTitle}>Conexión WiFi</Text>
  <Text style={styles.infoText}>
    Ingresa la IP del Arduino (la verás en el Monitor Serial)
  </Text>
  
  {!isConnected ? (
    <>
      <TextInput
        style={styles.textInput}
        placeholder="Ej: 192.168.1.100"
        value={ipAddress}
        onChangeText={setIpAddress}
        keyboardType="numeric"
        autoCapitalize="none"
        autoCorrect={false}
      />
      <TouchableOpacity
        style={styles.button}
        onPress={connectToArduino}
        disabled={isConnecting || !ipAddress.trim()}
      >
        {isConnecting ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>📡 Conectar al Arduino</Text>
        )}
      </TouchableOpacity>
    </>
  ) : (
    // ... código cuando está conectado
  )}
</View>
```

## 📱 Pasos Detallados para Recargar

1. **En tu iPhone:**
   - Abre Expo Go
   - Agita el teléfono (o toca con 3 dedos)
   - Toca **"Reload"**

2. **Si no aparece el menú:**
   - Cierra Expo Go completamente
   - Ábrelo de nuevo
   - Escanea el código QR otra vez

3. **Espera a que cargue:**
   - Deberías ver "Sistema de Radar" en la parte superior
   - Deberías ver "Conexión WiFi" como sección
   - Deberías ver un campo de texto para ingresar la IP

## ✅ Qué Deberías Ver

Cuando la app cargue correctamente, deberías ver:

1. **Título**: "Sistema de Radar"
2. **Estado**: "Desconectado" (con indicador rojo)
3. **Sección "Conexión WiFi"** con:
   - Texto: "Ingresa la IP del Arduino..."
   - Campo de texto vacío con placeholder "Ej: 192.168.1.100"
   - Botón azul: "📡 Conectar al Arduino"

## 🆘 Si Nada Funciona

1. **Detén el servidor** (Ctrl+C en la terminal)
2. **Reinicia el servidor**:
   ```bash
   npm start
   ```
3. **En Expo Go, escanea el código QR de nuevo**
4. **Espera a que cargue completamente**

## 💡 Tip

Si después de recargar aún no ves el campo de IP, puede ser que:
- El código no se haya guardado correctamente
- Hay un error de JavaScript que impide el renderizado
- Necesitas verificar los errores en la consola de Expo Go




