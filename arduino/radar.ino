/*
 * Sistema de Radar con Arduino
 * Proyecto Universitario
 * 
 * Este código controla un radar con sensor ultrasónico y servo motor
 * Envía datos de ángulo y distancia vía Bluetooth
 * 
 * Componentes:
 * - Sensor Ultrasonido HC-SR04
 * - Servo Motor (SG90 o similar)
 * - Módulo Bluetooth HC-05 o HC-06
 */

#include <Servo.h>
#include <SoftwareSerial.h>

// Pines del Sensor Ultrasonido
const int trigPin = 7;
const int echoPin = 8;

// Pin del Servo Motor
const int servoPin = 9;

// Configuración Bluetooth (usando SoftwareSerial)
const int bluetoothTx = 10;  // RX del módulo Bluetooth
const int bluetoothRx = 11;  // TX del módulo Bluetooth

// Crear objetos
Servo radarServo;
SoftwareSerial bluetooth(bluetoothTx, bluetoothRx);

// Variables
int angle = 0;
int direction = 1;  // 1 para incrementar, -1 para decrementar
const int minAngle = 0;
const int maxAngle = 180;
const int stepAngle = 2;  // Grados por paso
const int delayTime = 15;  // Delay entre mediciones (ms)

void setup() {
  // Inicializar comunicación serial (para debugging)
  Serial.begin(9600);
  
  // Inicializar Bluetooth
  bluetooth.begin(9600);
  
  // Configurar pines del sensor
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
  
  // Inicializar servo
  radarServo.attach(servoPin);
  radarServo.write(0);
  
  // Esperar un momento para estabilizar
  delay(1000);
  
  // Mensaje de inicio
  Serial.println("Sistema de Radar iniciado");
  bluetooth.println("RADAR_START");
}

void loop() {
  // Mover el servo
  radarServo.write(angle);
  delay(30);  // Tiempo para que el servo se mueva
  
  // Medir distancia
  long distance = measureDistance();
  
  // Enviar datos vía Bluetooth en formato: ANGLE,DISTANCE
  bluetooth.print(angle);
  bluetooth.print(",");
  bluetooth.println(distance);
  
  // También enviar al Serial para debugging
  Serial.print("Angulo: ");
  Serial.print(angle);
  Serial.print("° - Distancia: ");
  Serial.print(distance);
  Serial.println(" cm");
  
  // Actualizar ángulo
  angle += direction * stepAngle;
  
  // Cambiar dirección al llegar a los límites
  if (angle >= maxAngle) {
    direction = -1;
    angle = maxAngle;
  } else if (angle <= minAngle) {
    direction = 1;
    angle = minAngle;
  }
  
  // Delay entre mediciones
  delay(delayTime);
}

/**
 * Mide la distancia usando el sensor ultrasónico
 * @return Distancia en centímetros
 */
long measureDistance() {
  // Limpiar el pin trigger
  digitalWrite(trigPin, LOW);
  delayMicroseconds(2);
  
  // Enviar pulso de 10 microsegundos
  digitalWrite(trigPin, HIGH);
  delayMicroseconds(10);
  digitalWrite(trigPin, LOW);
  
  // Leer el tiempo de respuesta
  long duration = pulseIn(echoPin, HIGH);
  
  // Calcular distancia (velocidad del sonido = 343 m/s = 0.0343 cm/μs)
  // Dividir por 2 porque el sonido va y vuelve
  long distance = (duration * 0.0343) / 2;
  
  // Limitar distancia máxima (sensor HC-SR04 tiene rango de ~2-400 cm)
  if (distance > 400 || distance < 2) {
    distance = 0;  // Fuera de rango
  }
  
  return distance;
}

/**
 * Versión alternativa con filtrado de ruido
 * Promedia varias mediciones para mayor precisión
 */
long measureDistanceFiltered(int samples = 5) {
  long sum = 0;
  int validSamples = 0;
  
  for (int i = 0; i < samples; i++) {
    long dist = measureDistance();
    if (dist > 0 && dist < 400) {  // Filtrar valores inválidos
      sum += dist;
      validSamples++;
    }
    delay(10);
  }
  
  if (validSamples > 0) {
    return sum / validSamples;
  }
  return 0;
}




