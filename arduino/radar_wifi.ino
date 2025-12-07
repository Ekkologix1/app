/*
 * Sistema de Radar con Arduino Uno R4 WiFi
 * Adaptado desde código original con Bluetooth
 * 
 * Componentes:
 * - Sensor Ultrasonido HC-SR04 (Trig: Pin 10, Echo: Pin 11)
 * - Servo Motor (Pin 12)
 * - Arduino Uno R4 WiFi (WiFi integrado)
 * 
 * Control:
 * - GET /start - Activa el radar
 * - GET /stop - Desactiva el radar
 * - GET /radar - Obtiene datos actuales (ángulo,distancia)
 * - GET /status - Obtiene estado del radar
 */

#include <Servo.h>
#include <WiFiS3.h>  // Para Arduino Uno R4 WiFi

// ===== CONFIGURACIÓN WIFI =====
// ⚠️ CAMBIA ESTOS VALORES CON LOS DE TU RED WIFI
const char* ssid = "iPhone de Nicolas";        // Nombre de tu red WiFi
const char* password = "noteentiendo"; // Contraseña de tu WiFi

// Puerto del servidor web
WiFiServer server(80);

// ===== CONFIGURACIÓN DEL RADAR (Mantiene tus pines originales) =====
// Pines del Sensor Ultrasónico
const int trigPin = 10;
const int echoPin = 11;

// Pin del Servo Motor
const int servoPin = 12;

// Variables para duración y distancia
long duration;
int distance;

// Variable de control
bool radarActive = false;  // Control de encendido/apagado
bool staticMode = false;   // Modo estático (no rota, solo mide en posición fija)

// Crear objeto Servo
Servo myServo;

// Variables para almacenar último dato
int lastAngle = 90;
int lastDistance = 0;

// Variables para el escaneo continuo
int scanAngle = 0;
int scanDirection = 1;  // 1 = incrementar, -1 = decrementar

void setup() {
  // Configurar pines del sensor
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
  
  // Inicializar comunicación serial (para debugging)
  Serial.begin(9600);
  // Esperar máximo 3 segundos para que se conecte el serial
  unsigned long startTime = millis();
  while (!Serial && (millis() - startTime < 3000)) {
    ; // Esperar máximo 3 segundos
  }
  delay(1000); // Dar tiempo para que el serial se estabilice
  
  // Mensaje de inicio para verificar que el código está corriendo
  Serial.println("\n=== SISTEMA DE RADAR INICIANDO ===");
  Serial.println("Serial OK - Iniciando componentes...");
  
  // Inicializar servo
  myServo.attach(servoPin);
  myServo.write(90); // Posición inicial
  Serial.println("Servo inicializado en pin 12");
  
  // Conectar a WiFi
  Serial.println("\nConectando a WiFi...");
  Serial.print("SSID: ");
  Serial.println(ssid);
  
  WiFi.begin(ssid, password);
  
  // Esperar conexión
  int attempts = 0;
  while (WiFi.status() != WL_CONNECTED && attempts < 20) {
    delay(500);
    Serial.print(".");
    attempts++;
  }
  
  if (WiFi.status() == WL_CONNECTED) {
    Serial.println("");
    Serial.println("WiFi conectado!");
    Serial.print("IP asignada: ");
    Serial.println(WiFi.localIP());
    Serial.println("Servidor web iniciado");
    Serial.println("Endpoints disponibles:");
    Serial.println("  - http://[IP]/start  (Activar radar)");
    Serial.println("  - http://[IP]/stop   (Desactivar radar)");
    Serial.println("  - http://[IP]/radar  (Obtener datos)");
    Serial.println("  - http://[IP]/status (Estado del radar)");
    
    // Iniciar servidor web
    server.begin();
  } else {
    Serial.println("");
    Serial.println("Error: No se pudo conectar a WiFi");
    Serial.println("Verifica SSID y contraseña");
  }
  
  // Mensaje de inicio (igual que tu código original)
  Serial.println("RADAR:READY");
}

// Variables globales para el escaneo
int currentAngle = 0;
int direction = 1;  // 1 = incrementar, -1 = decrementar
const int minAngle = 0;
const int maxAngle = 180;
const int stepAngle = 3;  // Grados por paso (3 para velocidad alta manteniendo fluidez)

void loop() {
  // Manejar peticiones HTTP del cliente (SIEMPRE primero para mayor responsividad)
  handleClient();
  
  // Solo escanear si el radar está activo
  if (radarActive) {
    // Verificar peticiones HTTP PRIMERO para máxima responsividad al detener
    handleClient();
    
    // Verificar si se detuvo (después de procesar HTTP)
    if (!radarActive) {
      myServo.write(90);
      currentAngle = 90;
      Serial.println("RADAR:OFF");
      return;
    }
    
    // Si está en modo estático, solo medir sin mover el servo
    if (staticMode) {
      // Asegurar que el servo esté en la posición actual
      myServo.write(currentAngle);
      delay(50);  // Pequeño delay para estabilizar medición
      
      // Medir distancia
      distance = calculateDistance();
      
      // Verificar HTTP después de medir
      handleClient();
      
      // Verificar si se detuvo
      if (!radarActive) {
        myServo.write(90);
        currentAngle = 90;
        Serial.println("RADAR:OFF");
        return;
      }
      
      // Guardar último dato
      lastAngle = currentAngle;
      lastDistance = distance;
      
      // Enviar datos en formato: ángulo,distancia.
      Serial.print(currentAngle);
      Serial.print(",");
      Serial.print(distance);
      Serial.print(".");
      
      // En modo estático, no actualizar el ángulo, solo medir
      delay(100);  // Delay entre mediciones en modo estático
    } else {
      // Modo normal: rotar y medir
      // Mover el servo un paso
      myServo.write(currentAngle);
      
      // Delay mínimo para movimiento rápido y fluido
      delay(3);  // Delay muy corto para máxima velocidad
      
      // Verificar HTTP después del delay del servo (antes de medir)
      handleClient();
      
      // Verificar si se detuvo
      if (!radarActive) {
        myServo.write(90);
        currentAngle = 90;
        Serial.println("RADAR:OFF");
        return;
      }
      
      // Medir distancia (optimizado para no causar pausas)
      distance = calculateDistance();
      
      // Verificar HTTP después de medir
      handleClient();
      
      // Verificar si se detuvo durante la medición
      if (!radarActive) {
        myServo.write(90);
        currentAngle = 90;
        Serial.println("RADAR:OFF");
        return;
      }
      
      // Guardar último dato
      lastAngle = currentAngle;
      lastDistance = distance;
      
      // Enviar datos en formato: ángulo,distancia. (igual que tu código original)
      Serial.print(currentAngle);
      Serial.print(",");
      Serial.print(distance);
      Serial.print(".");
      
      // Actualizar ángulo para el siguiente paso
      currentAngle += direction * stepAngle;
      
      // Cambiar dirección al llegar a los límites (sin pausa para movimiento continuo)
      if (currentAngle >= maxAngle) {
        direction = -1;
        currentAngle = maxAngle;
        // Verificar HTTP y si se debe detener
        handleClient();
        if (!radarActive) {
          myServo.write(90);
          currentAngle = 90;
          Serial.println("RADAR:OFF");
          return;
        }
        // Sin delay para cambio de dirección fluido y continuo
      } else if (currentAngle <= minAngle) {
        direction = 1;
        currentAngle = minAngle;
        // Verificar HTTP y si se debe detener
        handleClient();
        if (!radarActive) {
          myServo.write(90);
          currentAngle = 90;
          Serial.println("RADAR:OFF");
          return;
        }
        // Sin delay para cambio de dirección fluido y continuo
      }
    }
    
  } else {
    // Cuando está inactivo, asegurar que el servo esté en el centro
    if (currentAngle != 90) {
      myServo.write(90);
      currentAngle = 90;
    }
    delay(10); // Pausa muy corta cuando está inactivo para máxima responsividad
  }
}

/**
 * Maneja las peticiones HTTP del cliente
 * Versión mejorada con timeout para evitar bloqueos
 */
void handleClient() {
  WiFiClient client = server.available();
  
  if (client) {
    // No imprimir para peticiones de polling (/radar) para reducir ruido en Serial
    String currentLine = "";
    String request = "";
    unsigned long timeout = millis() + 2000;  // Timeout de 2 segundos
    bool isPollingRequest = false;  // Flag para detectar peticiones de polling
    
    while (client.connected() && (millis() < timeout)) {
      if (client.available()) {
        char c = client.read();
        timeout = millis() + 2000;  // Resetear timeout cuando hay datos
        
        if (c == '\n') {
          // Si la línea está en blanco, la petición HTTP terminó
          if (currentLine.length() == 0) {
            // Procesar la petición INMEDIATAMENTE
            if (request.indexOf("GET /stop") >= 0 || request.indexOf("GET /stop ") >= 0) {
              Serial.println("Cliente conectado - STOP");
              // Desactivar radar INMEDIATAMENTE (procesar primero para respuesta rápida)
              radarActive = false;
              myServo.write(90);  // Volver al centro inmediatamente
              currentAngle = 90;  // Resetear ángulo al centro
              client.println("HTTP/1.1 200 OK");
              client.println("Content-Type: text/plain");
              client.println("Access-Control-Allow-Origin: *");
              client.println("Connection: close");
              client.println();
              client.println("RADAR:OFF");
              Serial.println("RADAR:OFF (vía HTTP) - Detenido inmediatamente");
              client.stop();
              return;  // Salir inmediatamente después de detener
            }
            else if (request.indexOf("GET /start") >= 0 || request.indexOf("GET /start ") >= 0) {
              // Activar radar
              Serial.println("Cliente conectado - START");
              radarActive = true;
              currentAngle = 0;  // Empezar desde 0 grados
              direction = 1;     // Dirección inicial: incrementar
              client.println("HTTP/1.1 200 OK");
              client.println("Content-Type: text/plain");
              client.println("Access-Control-Allow-Origin: *");
              client.println("Connection: close");
              client.println();
              client.println("RADAR:ON");
              Serial.println("RADAR:ON (vía HTTP)");
            }
            else if (request.indexOf("GET /radar") >= 0 || request.indexOf("GET /radar ") >= 0) {
              // Obtener datos actuales (petición de polling - procesar rápido y silenciosamente)
              isPollingRequest = true;
              client.println("HTTP/1.1 200 OK");
              client.println("Content-Type: text/plain");
              client.println("Access-Control-Allow-Origin: *");
              client.println("Connection: close");
              client.println();
              // Enviar en formato: ángulo,distancia (sin punto para HTTP)
              client.print(lastAngle);
              client.print(",");
              client.println(lastDistance);
            }
            else if (request.indexOf("GET /status") >= 0 || request.indexOf("GET /status ") >= 0) {
              // Obtener estado
              client.println("HTTP/1.1 200 OK");
              client.println("Content-Type: text/plain");
              client.println("Access-Control-Allow-Origin: *");
              client.println("Connection: close");
              client.println();
              if (radarActive) {
                client.println("RADAR:ON");
              } else {
                client.println("RADAR:OFF");
              }
            }
            else if (request.indexOf("GET /static") >= 0) {
              // Cambiar modo estático: GET /static?enable=1 o /static?enable=0
              int enable = 0;
              
              // Extraer el valor de enable de la petición
              int enableIndex = request.indexOf("enable=");
              if (enableIndex >= 0) {
                enableIndex += 7;  // Avanzar después de "enable="
                String enableStr = "";
                while (enableIndex < request.length() && isDigit(request[enableIndex])) {
                  enableStr += request[enableIndex];
                  enableIndex++;
                }
                enable = enableStr.toInt();
                
                // Aplicar modo estático
                staticMode = (enable == 1);
                
                Serial.print("Modo estático: ");
                Serial.println(staticMode ? "ACTIVADO" : "DESACTIVADO");
              }
              
              client.println("HTTP/1.1 200 OK");
              client.println("Content-Type: text/plain");
              client.println("Access-Control-Allow-Origin: *");
              client.println("Connection: close");
              client.println();
              client.print("STATIC:");
              client.println(staticMode ? "ON" : "OFF");
            }
            else {
              // Petición no reconocida
              client.println("HTTP/1.1 404 Not Found");
              client.println("Content-Type: text/plain");
              client.println("Connection: close");
              client.println();
              client.println("404 - Endpoint no encontrado");
            }
            break;
          } else {
            // Guardar la línea de la petición
            if (currentLine.indexOf("GET") >= 0) {
              request = currentLine;
            }
            currentLine = "";
          }
        } else if (c != '\r') {
          currentLine += c;
        }
      }
    }
    
    client.stop();
    // Solo imprimir mensajes de conexión/desconexión para peticiones importantes (no polling)
    if (!isPollingRequest) {
      Serial.println("Cliente desconectado");
    }
  }
}

/**
 * Función para calcular distancia
 * Optimizada para velocidad manteniendo precisión
 */
int calculateDistance() { 
  // Limpiar el pin trigger
  digitalWrite(trigPin, LOW); 
  delayMicroseconds(2);
  
  // Enviar pulso de activación (10 microsegundos)
  digitalWrite(trigPin, HIGH); 
  delayMicroseconds(10);
  digitalWrite(trigPin, LOW);
  
  // Leer el tiempo de respuesta con timeout para detectar hasta 2 metros
  // Para 200 cm: tiempo máximo ≈ 11764 microsegundos, usamos 15000 para asegurar detección completa
  duration = pulseIn(echoPin, HIGH, 15000);
  
  // Si no hay respuesta (timeout), retornar 0
  if (duration == 0) {
    return 0;
  }
  
  // Calcular distancia (velocidad del sonido = 343 m/s = 0.034 cm/μs)
  // Dividir por 2 porque el sonido va y vuelve
  distance = duration * 0.034 / 2;
  
  // Filtrar valores fuera de rango válido (2 cm a 200 cm = 2 metros)
  if (distance < 2) {
    distance = 0;  // Muy cerca o error
  } else if (distance > 200) {
    distance = 0;  // Muy lejos (fuera del rango deseado de 2m)
  }
  
  return distance;
}

/**
 * Versión con filtrado para mayor precisión
 * Promedia varias mediciones para eliminar ruido y mejorar detección a distancia
 */
int calculateDistanceFiltered(int samples = 3) {
  long sum = 0;
  int validSamples = 0;
  
  for (int i = 0; i < samples; i++) {
    int dist = calculateDistance();
    
    // Solo aceptar mediciones válidas (entre 2 y 200 cm)
    if (dist >= 2 && dist <= 200) {
      sum += dist;
      validSamples++;
    }
    
    // Pequeña pausa entre mediciones para estabilidad
    delayMicroseconds(200);
  }
  
  if (validSamples > 0) {
    return sum / validSamples; // Promedio de las mediciones válidas
  }
  
  return 0; // No se detectó nada válido
}
