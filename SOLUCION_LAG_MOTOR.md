# Solución: Lag del Motor en Ciertos Ángulos

## 🔴 Problema

El motor servo se mueve fluido en algunos ángulos pero con lag en otros.

## 🔍 Causas Posibles

1. **Servo más lento en ciertos rangos**: Algunos servos tienen diferente velocidad según el ángulo
2. **Tiempo de medición variable**: El sensor puede tardar más en algunos casos
3. **Interrupciones de HTTP**: Las peticiones HTTP pueden causar variaciones en el timing
4. **Delay insuficiente**: El delay puede no ser suficiente para que el servo llegue a la posición

## ✅ Solución Implementada

### 1. **Delay Consistente**
- **Cambiado**: Delay fijo de **15ms** después de cada movimiento
- **Razón**: Asegura que el servo tenga tiempo suficiente para llegar a la posición en todos los ángulos

### 2. **Reorganización del Flujo**
- **Antes**: Mover → Delay → Verificar HTTP → Medir → Verificar HTTP
- **Ahora**: Mover → Delay → Medir → Verificar HTTP
- **Razón**: Mantiene el timing más consistente y predecible

### 3. **Delay en Cambio de Dirección**
- **Aumentado**: De 15ms a **20ms** al cambiar de dirección
- **Razón**: Los servos necesitan más tiempo cuando invierten la dirección

## 🔧 Cambios Técnicos

### Código Optimizado:

```cpp
// Mover el servo
myServo.write(currentAngle);
delay(15);  // Delay consistente

// Medir distancia (timing uniforme)
distance = calculateDistance();

// Verificar HTTP después (no interrumpe el timing)
handleClient();
```

## 📊 Resultado Esperado

- ✅ **Movimiento más uniforme** en todos los ángulos
- ✅ **Timing consistente** sin variaciones
- ✅ **Menos lag** en cualquier ángulo
- ✅ **Mejor fluidez** general

## 🎯 Ajustes Adicionales (Si Aún Hay Lag)

### Opción 1: Aumentar Delay Base
Si el lag persiste en ciertos ángulos, aumenta el delay:

```cpp
delay(18);  // En lugar de 15ms
```

### Opción 2: Delay Adaptativo por Ángulo
Si el servo es más lento en ciertos rangos, puedes usar un delay adaptativo:

```cpp
// Delay adaptativo según el ángulo
if (currentAngle < 30 || currentAngle > 150) {
  delay(18);  // Más tiempo en los extremos
} else {
  delay(15);  // Tiempo normal en el centro
}
```

### Opción 3: Verificar el Servo
Si el problema persiste, puede ser un problema del servo:
- **Servo dañado o desgastado**
- **Voltaje insuficiente** (el servo necesita 5V estables)
- **Carga excesiva** (el servo está moviendo algo muy pesado)

## 🔍 Diagnóstico

### Paso 1: Verificar Voltaje
- Asegúrate de que el servo reciba **5V estables**
- Si usas batería, verifica que tenga suficiente carga

### Paso 2: Probar Diferentes Ángulos
- Observa en qué ángulos específicos hay lag
- Si es siempre en los mismos ángulos, puede ser un problema mecánico

### Paso 3: Verificar Carga
- Si el servo mueve algo pesado, puede ser más lento
- Prueba sin carga para ver si el problema persiste

## 💡 Consejos

1. **Servo de Calidad**: Los servos baratos pueden tener velocidades inconsistentes
2. **Alimentación Estable**: Usa una fuente de alimentación dedicada para el servo si es posible
3. **Lubricación**: Si el servo hace ruido, puede necesitar lubricación

## 🔄 Para Aplicar los Cambios

1. **Sube el código actualizado** al Arduino
2. **Prueba el radar** y observa si el movimiento es más uniforme
3. **Si aún hay lag**, prueba las opciones adicionales arriba

## 📝 Notas

- El delay de 15ms es un buen balance entre velocidad y consistencia
- Algunos servos pueden necesitar más tiempo, especialmente los más baratos
- El movimiento de 1 grado por paso ayuda a mantener la fluidez

