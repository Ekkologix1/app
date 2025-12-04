# Mejorar Rango de Detección a 2 Metros

## 🔧 Cambios Realizados

He mejorado la función `calculateDistance()` para:
- ✅ **Detectar hasta 2 metros (200 cm)**
- ✅ **Mejor timeout** para distancias mayores
- ✅ **Filtrado mejorado** para evitar valores erróneos

## 📝 Mejoras en el Código

### 1. Timeout Aumentado

```cpp
duration = pulseIn(echoPin, HIGH, 15000); // Timeout de 15ms
```

Esto permite detectar objetos hasta ~2.5 metros (damos margen sobre los 2m requeridos).

### 2. Filtrado Mejorado

Ahora solo acepta valores entre **2 cm y 200 cm**:
- Menos de 2 cm → Ruido o muy cercano
- Más de 200 cm → Fuera del rango deseado

### 3. Verificación de Timeout

Si el sensor no recibe eco (timeout), retorna 0 en lugar de un valor erróneo.

## 🎯 Si Aún No Detecta a 2 Metros

### Verificar el Sensor

1. **Prueba manualmente**:
   - Coloca un objeto a 1 metro
   - Luego a 1.5 metros
   - Finalmente a 2 metros
   - Verifica en el Monitor Serial qué distancias reporta

2. **Posibles problemas**:
   - Sensor mal conectado
   - Alimentación insuficiente
   - Superficie del objeto (materiales blandos no reflejan bien)
   - Ángulo del objeto (debe estar perpendicular al sensor)

### Mejorar la Detección

Si quieres mayor precisión, puedes usar la versión con filtrado (opcional):

En el código, cambia:
```cpp
distance = calculateDistance();
```

Por:
```cpp
distance = calculateDistanceFiltered(3); // Promedia 3 muestras
```

Esto mejora la precisión pero hace el escaneo un poco más lento.

## 🔍 Verificar el Rango Actual

1. **Sube el código actualizado** al Arduino
2. **Activa el radar** desde la app
3. **Coloca objetos a diferentes distancias**:
   - 50 cm
   - 100 cm (1 metro)
   - 150 cm (1.5 metros)
   - 200 cm (2 metros)
4. **Observa** qué distancias reporta

## 💡 Tips para Mejor Detección

- **Superficies duras** (pared, mesa) se detectan mejor que objetos blandos
- **Objetos grandes** se detectan mejor que pequeños
- **Superficie perpendicular** al sensor funciona mejor
- **Buena iluminación** ayuda (aunque el sensor es ultrasónico)

## 📊 Rango del HC-SR04

El sensor HC-SR04 puede detectar teóricamente:
- **Mínimo**: 2 cm
- **Máximo teórico**: 400 cm (4 metros)
- **Máximo práctico**: 200-300 cm (2-3 metros)

Para tu proyecto, 2 metros es un rango perfectamente alcanzable.

