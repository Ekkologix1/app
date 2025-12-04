/**
 * Servicio de Bluetooth - Capa de Abstracción
 * 
 * NOTA: Esta es una implementación de simulación para desarrollo.
 * Para producción, necesitarás usar una librería nativa de Bluetooth.
 * 
 * Opciones:
 * 1. react-native-ble-manager (requiere build nativo)
 * 2. @react-native-community/bluetooth (requiere build nativo)
 * 3. Crear un módulo nativo personalizado
 */

class BluetoothService {
  constructor() {
    this.isAvailable = false;
    this.isEnabled = false;
    this.devices = [];
    this.connectedDevice = null;
    this.onDataReceived = null;
  }

  /**
   * Verificar si Bluetooth está disponible
   */
  async isBluetoothAvailable() {
    // En producción, esto verificaría la disponibilidad real
    return new Promise((resolve) => {
      // Simulación: siempre disponible en desarrollo
      resolve(true);
    });
  }

  /**
   * Verificar si Bluetooth está activado
   */
  async isBluetoothEnabled() {
    return new Promise((resolve) => {
      // En producción, esto verificaría el estado real
      // Por ahora, simulamos que está activado
      resolve(true);
    });
  }

  /**
   * Escanear dispositivos Bluetooth
   */
  async scanForDevices() {
    return new Promise((resolve, reject) => {
      // Simulación: devolver dispositivos de ejemplo
      setTimeout(() => {
        const mockDevices = [
          {
            id: 'mock-hc05-001',
            name: 'HC-05',
            rssi: -45,
          },
          {
            id: 'mock-hc06-002',
            name: 'HC-06',
            rssi: -52,
          },
        ];
        resolve(mockDevices);
      }, 2000);
    });
  }

  /**
   * Conectar a un dispositivo
   */
  async connectToDevice(deviceId) {
    return new Promise((resolve, reject) => {
      // Simulación: conectar exitosamente
      setTimeout(() => {
        this.connectedDevice = { id: deviceId };
        this.startMockDataStream();
        resolve(this.connectedDevice);
      }, 1000);
    });
  }

  /**
   * Desconectar del dispositivo
   */
  async disconnect() {
    return new Promise((resolve) => {
      if (this.dataInterval) {
        clearInterval(this.dataInterval);
        this.dataInterval = null;
      }
      this.connectedDevice = null;
      resolve();
    });
  }

  /**
   * Iniciar flujo de datos simulado (para desarrollo)
   */
  startMockDataStream() {
    let angle = 0;
    let direction = 1;

    this.dataInterval = setInterval(() => {
      if (!this.connectedDevice) {
        return;
      }

      // Simular datos del radar
      const distance = 20 + Math.random() * 150;
      const data = `${angle},${Math.round(distance)}`;

      if (this.onDataReceived) {
        this.onDataReceived(data);
      }

      // Actualizar ángulo
      angle += direction * 2;
      if (angle >= 180) {
        direction = -1;
        angle = 180;
      } else if (angle <= 0) {
        direction = 1;
        angle = 0;
      }
    }, 50); // Enviar datos cada 50ms
  }

  /**
   * Configurar callback para recibir datos
   */
  setOnDataReceived(callback) {
    this.onDataReceived = callback;
  }
}

// Exportar instancia singleton
export default new BluetoothService();




