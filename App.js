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
} from 'react-native';
import { StatusBar as ExpoStatusBar } from 'expo-status-bar';
import BluetoothService from './utils/BluetoothService';
import RadarView from './components/RadarView';

const { width } = Dimensions.get('window');

export default function App() {
  const [isScanning, setIsScanning] = useState(false);
  const [devices, setDevices] = useState([]);
  const [connectedDevice, setConnectedDevice] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [radarData, setRadarData] = useState([]);
  const [currentAngle, setCurrentAngle] = useState(0);
  const [currentDistance, setCurrentDistance] = useState(0);
  const [isReceiving, setIsReceiving] = useState(false);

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

  const scanForDevices = async () => {
    try {
      const isEnabled = await BluetoothService.isBluetoothEnabled();
      if (!isEnabled) {
        Alert.alert(
          'Bluetooth Desactivado',
          'Por favor activa Bluetooth en la configuración de tu dispositivo'
        );
        return;
      }

      setIsScanning(true);
      setDevices([]);

      const scannedDevices = await BluetoothService.scanForDevices();
      setDevices(scannedDevices);
      setIsScanning(false);

      if (scannedDevices.length === 0) {
        Alert.alert('Sin dispositivos', 'No se encontraron dispositivos Bluetooth');
      }
    } catch (error) {
      console.error('Error scanning:', error);
      Alert.alert('Error', 'No se pudo escanear dispositivos: ' + error.message);
      setIsScanning(false);
    }
  };

  const connectToDevice = async (device) => {
    try {
      setIsConnected(false);
      const connection = await BluetoothService.connectToDevice(device.id);
      setConnectedDevice(connection);
      setIsConnected(true);

      // Configurar callback para recibir datos
      BluetoothService.setOnDataReceived((data) => {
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

      setIsReceiving(true);
    } catch (error) {
      console.error('Error connecting:', error);
      Alert.alert('Error de Conexión', 'No se pudo conectar al dispositivo: ' + error.message);
      setIsConnected(false);
    }
  };


  const disconnect = async () => {
    try {
      await BluetoothService.disconnect();
      setConnectedDevice(null);
      setIsConnected(false);
      setIsReceiving(false);
      setRadarData([]);
      setCurrentAngle(0);
      setCurrentDistance(0);
    } catch (error) {
      console.error('Error disconnecting:', error);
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
          {isReceiving && (
            <View style={styles.statusRow}>
              <ActivityIndicator size="small" color="#34C759" />
              <Text style={styles.statusText}>Recibiendo datos...</Text>
            </View>
          )}
        </View>

        {/* Controles de Bluetooth */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Conexión Bluetooth</Text>
          
          {!isConnected ? (
            <>
              <TouchableOpacity
                style={styles.button}
                onPress={scanForDevices}
                disabled={isScanning}
              >
                {isScanning ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.buttonText}>🔍 Buscar Dispositivos</Text>
                )}
              </TouchableOpacity>

              {devices.length > 0 && (
                <View style={styles.deviceList}>
                  {devices.map((device) => (
                    <TouchableOpacity
                      key={device.id}
                      style={styles.deviceItem}
                      onPress={() => connectToDevice(device)}
                    >
                      <Text style={styles.deviceName}>{device.name || 'Dispositivo Desconocido'}</Text>
                      <Text style={styles.deviceId}>{device.id}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </>
          ) : (
            <TouchableOpacity
              style={[styles.button, styles.disconnectButton]}
              onPress={disconnect}
            >
              <Text style={styles.buttonText}>Desconectar</Text>
            </TouchableOpacity>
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
});
