import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Alert,
  ActivityIndicator,
  Dimensions,
  TextInput,
} from 'react-native';
import { StatusBar as ExpoStatusBar } from 'expo-status-bar';
import WiFiService from './utils/WiFiService';
import RadarView from './components/RadarView';

const { width } = Dimensions.get('window');

export default function App() {
  const [ipAddress, setIpAddress] = useState('');
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [radarActive, setRadarActive] = useState(false);
  const [radarData, setRadarData] = useState([]);
  const [currentAngle, setCurrentAngle] = useState(0);
  const [currentDistance, setCurrentDistance] = useState(0);
  const [isReceiving, setIsReceiving] = useState(false);
  const [staticMode, setStaticMode] = useState(false);  // Modo estático

  // Formato esperado del Arduino: "ANGLE,DISTANCE" (ej: "45,120")
  const parseRadarData = (data) => {
    try {
      const parts = data.trim().split(',');
      if (parts.length === 2) {
        const angle = parseFloat(parts[0]);
        const distance = parseFloat(parts[1]);
        if (!isNaN(angle) && !isNaN(distance)) {
          return { angle, distance, timestamp: Date.now() };
        }
      }
    } catch (error) {
      console.error('Error parsing data:', error);
    }
    return null;
  };

  const connectToArduino = async () => {
    if (!ipAddress.trim()) {
      Alert.alert('IP Requerida', 'Por favor ingresa la dirección IP del Arduino');
      return;
    }

    try {
      setIsConnecting(true);
      setIsConnected(false);

      const connected = await WiFiService.connect(ipAddress.trim(), 80);
      
      if (connected) {
        setIsConnected(true);
        
        // Verificar estado inicial del radar
        try {
          const status = await WiFiService.getStatus();
          setRadarActive(status === 'RADAR:ON');
        } catch (error) {
          console.error('Error obteniendo estado:', error);
        }

        // Configurar callback para recibir datos
        WiFiService.setOnDataReceived((data) => {
          const parsed = parseRadarData(data);
          if (parsed) {
            setCurrentAngle(parsed.angle);
            setCurrentDistance(parsed.distance);
            setRadarData(prev => {
              const updated = [...prev, parsed];
              return updated.slice(-100); // Mantener solo los últimos 100 puntos
            });
          }
        });

        Alert.alert('Conectado', 'Conexión exitosa con el Arduino');
      } else {
        Alert.alert('Error de Conexión', 'No se pudo conectar al Arduino. Verifica:\n- Que el Arduino esté encendido\n- Que estés en la misma red WiFi\n- Que la IP sea correcta');
      }
    } catch (error) {
      console.error('Error connecting:', error);
      Alert.alert('Error de Conexión', 'No se pudo conectar: ' + error.message);
      setIsConnected(false);
    } finally {
      setIsConnecting(false);
    }
  };


  const disconnect = async () => {
    try {
      // Desactivar radar antes de desconectar
      if (radarActive) {
        await WiFiService.stopRadar();
      }
      WiFiService.disconnect();
      setIsConnected(false);
      setIsReceiving(false);
      setRadarActive(false);
      setRadarData([]);
      setCurrentAngle(0);
      setCurrentDistance(0);
      Alert.alert('Desconectado', 'Se desconectó del Arduino');
    } catch (error) {
      console.error('Error disconnecting:', error);
    }
  };

  const startRadar = async () => {
    try {
      // Verificar conexión antes de intentar activar
      const connectionStatus = WiFiService.getConnectionStatus();
      if (!connectionStatus.isConnected) {
        Alert.alert(
          'Sin Conexión', 
          'No hay conexión con el Arduino.\n\nPor favor, conéctate primero usando el botón "Conectar".'
        );
        return;
      }

      const response = await WiFiService.startRadar();
      setRadarActive(true);
      setIsReceiving(true);
      Alert.alert('Radar Activado', 'El radar ha comenzado a escanear');
    } catch (error) {
      console.error('Error activando radar:', error);
      
      // Mensaje más amigable para el usuario
      let errorMessage = error.message || 'Error desconocido';
      
      // Asegurar que el estado quede limpio
      setRadarActive(false);
      setIsReceiving(false);
      
      // Si el error indica que se perdió la conexión, actualizar el estado
      if (errorMessage.includes('conexión se perdió') || errorMessage.includes('No hay conexión')) {
        setIsConnected(false);
        WiFiService.disconnect();
      }
      
      Alert.alert(
        'Error al Activar Radar', 
        errorMessage + '\n\nSugerencias:\n• Verifica que el Arduino esté encendido\n• Verifica la conexión WiFi\n• Intenta desconectar y volver a conectar'
      );
    }
  };

  const stopRadar = async () => {
    try {
      // Detener el polling inmediatamente
      setIsReceiving(false);
      setRadarActive(false);
      
      // Enviar comando al Arduino para detener
      await WiFiService.stopRadar();
      
      // Limpiar datos actuales opcional (comentado para mantener el mapa)
      // setRadarData([]);
      // setCurrentAngle(0);
      // setCurrentDistance(0);
      
      Alert.alert('Radar Desactivado', 'El radar se ha detenido');
    } catch (error) {
      console.error('Error desactivando radar:', error);
      // Aún así, actualizar el estado local
      setRadarActive(false);
      setIsReceiving(false);
      Alert.alert('Radar Desactivado', 'El radar se ha detenido (puede haber un retraso en el Arduino)');
    }
  };

  // Función para agregar datos de prueba (útil para desarrollo sin Arduino)
  const addTestData = () => {
    const testAngle = Math.random() * 360;
    const testDistance = 20 + Math.random() * 100;
    const newData = { angle: testAngle, distance: testDistance, timestamp: Date.now() };
    
    setCurrentAngle(testAngle);
    setCurrentDistance(testDistance);
    
    setRadarData(prev => {
      const updated = [...prev, newData];
      // Mantener solo los últimos 100 puntos
      return updated.slice(-100);
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ExpoStatusBar style="auto" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Sistema de Radar</Text>
          <Text style={styles.subtitle}>Proyecto Universitario</Text>
        </View>

        {/* Estado de Conexión */}
        <View style={styles.statusSection}>
          <View style={styles.statusRow}>
            <View style={[styles.statusIndicator, isConnected && styles.statusConnected]} />
            <Text style={styles.statusText}>
              {isConnected ? 'Conectado' : 'Desconectado'}
            </Text>
          </View>
          {isConnected && (
            <View style={styles.statusRow}>
              <Text style={styles.statusText}>
                Radar: {radarActive ? '🟢 ACTIVO' : '🔴 INACTIVO'}
              </Text>
            </View>
          )}
          {isReceiving && (
            <View style={styles.statusRow}>
              <ActivityIndicator size="small" color="#34C759" />
              <Text style={styles.statusText}>Recibiendo datos...</Text>
            </View>
          )}
        </View>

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
                keyboardType="default"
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
            <>
              <View style={styles.connectedInfo}>
                <Text style={styles.connectedText}>Conectado a: {ipAddress}</Text>
              </View>
              
              {/* Controles del Radar */}
              <View style={styles.radarControls}>
                {!radarActive ? (
                  <TouchableOpacity
                    style={[styles.button, styles.startButton]}
                    onPress={startRadar}
                  >
                    <Text style={styles.buttonText}>▶️ Activar Radar</Text>
                  </TouchableOpacity>
                ) : (
                  <>
                    <TouchableOpacity
                      style={[styles.button, styles.stopButton]}
                      onPress={stopRadar}
                    >
                      <Text style={styles.buttonText}>⏹️ Detener Radar</Text>
                    </TouchableOpacity>
                    
                    {/* Botón Modo Estático */}
                    <TouchableOpacity
                      style={[styles.button, staticMode ? styles.staticButtonActive : styles.staticButton]}
                      onPress={async () => {
                        try {
                          const newStaticMode = !staticMode;
                          await WiFiService.setStaticMode(newStaticMode);
                          setStaticMode(newStaticMode);
                        } catch (error) {
                          console.error('Error cambiando modo estático:', error);
                          Alert.alert('Error', 'No se pudo cambiar el modo estático');
                        }
                      }}
                    >
                      <Text style={styles.buttonText}>
                        {staticMode ? '🔒 Modo Estático: ON' : '🔄 Modo Estático: OFF'}
                      </Text>
                    </TouchableOpacity>
                  </>
                )}
              </View>
              
              <TouchableOpacity
                style={[styles.button, styles.disconnectButton]}
                onPress={disconnect}
              >
                <Text style={styles.buttonText}>Desconectar</Text>
              </TouchableOpacity>
            </>
          )}
        </View>

        {/* Visualización del Radar */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Visualización del Radar</Text>
          <View style={styles.radarContainer}>
            <RadarView
              data={radarData}
              currentAngle={currentAngle}
              currentDistance={currentDistance}
              width={width - 80}
              height={width - 80}
            />
          </View>
        </View>

        {/* Datos Actuales */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Datos en Tiempo Real</Text>
          <View style={styles.dataRow}>
            <View style={styles.dataItem}>
              <Text style={styles.dataLabel}>Ángulo</Text>
              <Text style={styles.dataValue}>{currentAngle.toFixed(1)}°</Text>
            </View>
            <View style={styles.dataItem}>
              <Text style={styles.dataLabel}>Distancia</Text>
              <Text style={styles.dataValue}>{currentDistance.toFixed(1)} cm</Text>
            </View>
          </View>
          <View style={styles.dataRow}>
            <View style={styles.dataItem}>
              <Text style={styles.dataLabel}>Puntos Detectados</Text>
              <Text style={styles.dataValue}>{radarData.length}</Text>
            </View>
          </View>
        </View>

        {/* Modo de Prueba (para desarrollo sin Arduino) */}
        {!isConnected && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Modo de Prueba</Text>
            <Text style={styles.testInfo}>
              Usa este modo para probar la visualización sin Arduino
            </Text>
            <TouchableOpacity
              style={[styles.button, styles.testButton]}
              onPress={addTestData}
            >
              <Text style={styles.buttonText}>Agregar Dato de Prueba</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, styles.clearButton]}
              onPress={() => {
                setRadarData([]);
                setCurrentAngle(0);
                setCurrentDistance(0);
              }}
            >
              <Text style={styles.buttonText}>Limpiar Datos</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  scrollContent: {
    padding: 20,
    paddingTop: 60,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#00ff00',
    marginBottom: 8,
    textShadowColor: '#00ff00',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#888',
  },
  statusSection: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#333',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  statusIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#ff3b30',
    marginRight: 10,
  },
  statusConnected: {
    backgroundColor: '#34C759',
  },
  statusText: {
    color: '#fff',
    fontSize: 14,
  },
  section: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#333',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#00ff00',
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  disconnectButton: {
    backgroundColor: '#ff3b30',
  },
  testButton: {
    backgroundColor: '#ff9500',
  },
  clearButton: {
    backgroundColor: '#8e8e93',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  deviceList: {
    marginTop: 15,
  },
  deviceItem: {
    backgroundColor: '#2a2a2a',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#444',
  },
  deviceName: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  deviceId: {
    color: '#888',
    fontSize: 12,
  },
  radarContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0a0a0a',
    borderRadius: 12,
    padding: 20,
    borderWidth: 2,
    borderColor: '#00ff00',
  },
  dataRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 15,
  },
  dataItem: {
    alignItems: 'center',
    flex: 1,
  },
  dataLabel: {
    color: '#888',
    fontSize: 14,
    marginBottom: 5,
  },
  dataValue: {
    color: '#00ff00',
    fontSize: 24,
    fontWeight: 'bold',
  },
  testInfo: {
    color: '#888',
    fontSize: 14,
    marginBottom: 15,
    textAlign: 'center',
  },
  infoText: {
    color: '#888',
    fontSize: 14,
    marginBottom: 15,
    textAlign: 'center',
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#444',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 15,
    backgroundColor: '#2a2a2a',
    color: '#fff',
  },
  connectedInfo: {
    backgroundColor: '#2a2a2a',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#34C759',
  },
  connectedText: {
    color: '#34C759',
    fontSize: 14,
    textAlign: 'center',
  },
  radarControls: {
    marginBottom: 15,
  },
  startButton: {
    backgroundColor: '#34C759',
  },
  stopButton: {
    backgroundColor: '#ff9500',
  },
  staticButton: {
    backgroundColor: '#5856D6',
    marginTop: 10,
  },
  staticButtonActive: {
    backgroundColor: '#34C759',
    marginTop: 10,
  },
});
