# Control de Velocidad del Radar

## 🎯 Funcionalidad

Se ha agregado un control de velocidad en la app que permite ajustar la velocidad del motor del radar en tiempo real.

## ✅ Características

### 5 Niveles de Velocidad:

1. **Nivel 1 - Lenta (más fluida)**
   - Paso: 1 grado
   - Delay: 8ms
   - Ideal para: Máxima precisión y fluidez

2. **Nivel 2 - Media**
   - Paso: 2 grados
   - Delay: 5ms
   - Ideal para: Balance entre velocidad y fluidez

3. **Nivel 3 - Rápida (Default)**
   - Paso: 3 grados
   - Delay: 3ms
   - Ideal para: Uso general

4. **Nivel 4 - Muy rápida**
   - Paso: 4 grados
   - Delay: 2ms
   - Ideal para: Escaneo rápido

5. **Nivel 5 - Máxima**
   - Paso: 5 grados
   - Delay: 1ms
   - Ideal para: Velocidad máxima

## 🎮 Cómo Usar

1. **Conecta al Arduino** desde la app
2. **Activa el radar** (opcional, puedes cambiar velocidad antes o durante)
3. **Usa los botones + y -** para ajustar la velocidad
4. **Observa el indicador** que muestra el nivel actual (1-5)
5. **Lee la descripción** debajo de los botones para ver qué nivel está activo

## 📱 Interfaz

Los controles de velocidad aparecen debajo de los botones de activar/detener radar:

```
┌─────────────────────────┐
│  Velocidad: 3/5         │
│                         │
│    [−]      [+]         │
│                         │
│    Rápida              │
└─────────────────────────┘
```

- **Botón −**: Reduce la velocidad (mínimo: nivel 1)
- **Botón +**: Aumenta la velocidad (máximo: nivel 5)
- **Indicador**: Muestra el nivel actual (1-5)
- **Descripción**: Muestra el nombre del nivel actual

## 🔧 Cambios Técnicos

### En el Arduino (`arduino/radar_wifi.ino`):

1. **Variables de velocidad**:
   - `stepAngle`: Grados por paso (1-5)
   - `stepDelay`: Delay en milisegundos (1-8)
   - `currentSpeed`: Nivel actual (1-5)

2. **Nuevo endpoint**: `GET /speed?level=1-5`
   - Cambia la velocidad del radar
   - Responde con `SPEED:N` donde N es el nivel

3. **Configuración automática**:
   - Al cambiar el nivel, se ajustan automáticamente `stepAngle` y `stepDelay`

### En la App (`App.js`):

1. **Estado de velocidad**: `speedLevel` (1-5, default: 3)
2. **Controles visuales**: Botones + y - con indicador
3. **Integración con WiFiService**: Usa `WiFiService.setSpeed()`

### En WiFiService (`utils/WiFiService.js`):

1. **Nuevo método**: `setSpeed(speedLevel)`
   - Envía petición HTTP al Arduino
   - Valida que el nivel esté entre 1 y 5
   - Maneja errores de conexión

## 📊 Comparación de Velocidades

| Nivel | Paso | Delay | Tiempo/180° | Ciclo Completo |
|-------|------|-------|-------------|----------------|
| 1     | 1°   | 8ms   | ~2.7s       | ~5.4s          |
| 2     | 2°   | 5ms   | ~1.4s       | ~2.8s          |
| 3     | 3°   | 3ms   | ~0.9s       | ~1.8s          |
| 4     | 4°   | 2ms   | ~0.6s       | ~1.2s          |
| 5     | 5°   | 1ms   | ~0.4s       | ~0.8s          |

## 💡 Recomendaciones

- **Para precisión**: Usa nivel 1 o 2
- **Para uso general**: Usa nivel 3 (default)
- **Para escaneo rápido**: Usa nivel 4 o 5
- **Para presentaciones**: Usa nivel 2 o 3 para buena visibilidad

## 🔄 Cambios en Tiempo Real

- ✅ La velocidad se cambia **inmediatamente** al presionar los botones
- ✅ Funciona **mientras el radar está activo** o inactivo
- ✅ El cambio es **permanente** hasta que lo cambies de nuevo
- ✅ No necesitas reiniciar el radar

## ⚠️ Notas Importantes

1. **Límites**: Los botones se deshabilitan automáticamente en los extremos (1 y 5)
2. **Conexión**: Necesitas estar conectado al Arduino para cambiar la velocidad
3. **Persistencia**: La velocidad se mantiene hasta que cambies el nivel o reinicies el Arduino
4. **Estabilidad**: Niveles muy altos (4-5) pueden ser menos estables en algunos servos

## 🆘 Solución de Problemas

### Los botones no funcionan:
- Verifica que estés conectado al Arduino
- Revisa la consola para ver errores
- Intenta desconectar y reconectar

### La velocidad no cambia:
- Verifica que el código del Arduino esté actualizado
- Revisa el Monitor Serial del Arduino para ver si llega el comando
- Asegúrate de que el endpoint `/speed` esté funcionando

### El movimiento es inestable:
- Reduce la velocidad a un nivel menor (1-3)
- Verifica que el servo tenga suficiente voltaje (5V)
- Algunos servos más baratos pueden necesitar velocidades menores

## 🎨 Personalización

Si quieres ajustar los valores de velocidad, modifica el código en `arduino/radar_wifi.ino`:

```cpp
switch(speedLevel) {
  case 1:
    stepAngle = 1;  // Cambia estos valores
    stepDelay = 8;   // según tus necesidades
    break;
  // ... otros casos
}
```

