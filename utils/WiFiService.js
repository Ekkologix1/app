/**
 * Servicio WiFi para comunicación con Arduino
 * 
 * Este servicio se conecta al Arduino vía HTTP
 * No requiere módulos nativos, funciona con Expo Go
 */

class WiFiService {
  constructor() {
    this.serverUrl = null;
    this.isConnected = false;
    this.pollingInterval = null;
    this.onDataReceived = null;
    this.pollingActive = false;  // Control para saber si el polling debe estar activo
  }

  /**
   * Conectar al servidor del Arduino
   * @param {string} ipAddress - IP del Arduino (ej: "192.168.1.100")
   * @param {number} port - Puerto del servidor (default: 80)
   */
  async connect(ipAddress, port = 80) {
    try {
      // Limpiar la IP (eliminar espacios y http:// si existe)
      const cleanIP = ipAddress.trim().replace(/^http:\/\//, '').replace(/\/$/, '');
      this.serverUrl = `http://${cleanIP}:${port}`;
      
      console.log(`Intentando conectar a: ${this.serverUrl}`);
      
      // Probar conexión con endpoint más simple (status primero)
      const response = await fetch(`${this.serverUrl}/status`, {
        method: 'GET',
        headers: {
          'Accept': 'text/plain',
        },
      });

      if (response.ok) {
        this.isConnected = true;
        this.startPolling();
        return true;
      } else {
        throw new Error('No se pudo conectar al servidor');
      }
    } catch (error) {
      console.error('Error conectando:', error);
      this.isConnected = false;
      return false;
    }
  }

  /**
   * Desconectar del servidor
   */
  disconnect() {
    this.isConnected = false;
    this.stopPolling();  // Usar el método stopPolling para consistencia
    this.serverUrl = null;
  }

  /**
   * Iniciar polling de datos
   */
  startPolling() {
    if (this.pollingInterval) {
      clearInterval(this.pollingInterval);
    }
    
    this.pollingActive = true;  // Marcar que el polling está activo

    // Polling cada 100ms (más espaciado para no bloquear otras peticiones)
    this.pollingInterval = setInterval(async () => {
      // Verificar si el polling debe continuar
      if (!this.isConnected || !this.serverUrl || !this.pollingActive) {
        return;
      }

      try {
        // Crear un AbortController para timeout rápido
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 500); // Timeout de 500ms
        
        const response = await fetch(`${this.serverUrl}/radar`, {
          method: 'GET',
          headers: {
            'Accept': 'text/plain',
          },
          signal: controller.signal,
        });

        clearTimeout(timeoutId);

        if (response.ok) {
          const data = await response.text();
          if (this.onDataReceived && data) {
            this.onDataReceived(data.trim());
          }
        }
      } catch (error) {
        // Ignorar errores normales de red silenciosamente
        // Estos errores son comunes y no son críticos:
        // - El radar está detenido y no hay datos nuevos
        // - Hay problemas temporales de conexión WiFi
        // - El Arduino está procesando otro comando
        // - Timeout normal del AbortController
        // No mostrar estos errores en consola para evitar spam
      }
    }, 100); // Polling cada 100ms (menos frecuente para no bloquear)
  }
  
  /**
   * Detener polling de datos
   */
  stopPolling() {
    this.pollingActive = false;
    if (this.pollingInterval) {
      clearInterval(this.pollingInterval);
      this.pollingInterval = null;
    }
  }

  /**
   * Obtener datos una vez (sin polling)
   */
  async getData() {
    if (!this.serverUrl) {
      throw new Error('No hay servidor configurado');
    }

    try {
      const response = await fetch(`${this.serverUrl}/radar`, {
        method: 'GET',
        headers: {
          'Accept': 'text/plain',
        },
      });

      if (response.ok) {
        const data = await response.text();
        return data.trim();
      } else {
        throw new Error(`Error HTTP: ${response.status}`);
      }
    } catch (error) {
      console.error('Error obteniendo datos:', error);
      throw error;
    }
  }

  /**
   * Configurar callback para recibir datos
   */
  setOnDataReceived(callback) {
    this.onDataReceived = callback;
  }

  /**
   * Verificar que la conexión esté activa
   */
  async verifyConnection() {
    if (!this.serverUrl) {
      return false;
    }

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3000);
      
      const response = await fetch(`${this.serverUrl}/status`, {
        method: 'GET',
        headers: {
          'Accept': 'text/plain',
        },
        signal: controller.signal,
      });

      clearTimeout(timeoutId);
      return response.ok;
    } catch (error) {
      return false;
    }
  }

  /**
   * Activar el radar
   */
  async startRadar() {
    if (!this.serverUrl) {
      throw new Error('No hay servidor configurado');
    }

    if (!this.isConnected) {
      throw new Error('No hay conexión con el Arduino');
    }

    // Verificar que la conexión siga activa antes de intentar activar
    const connectionOk = await this.verifyConnection();
    if (!connectionOk) {
      this.isConnected = false;
      throw new Error('La conexión con el Arduino se perdió. Por favor, reconéctate.');
    }

    try {
      // Crear un AbortController para timeout
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000); // Timeout de 5 segundos
      
      const response = await fetch(`${this.serverUrl}/start`, {
        method: 'GET',
        headers: {
          'Accept': 'text/plain',
        },
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (response.ok) {
        const data = await response.text();
        // Reiniciar el polling si no está activo
        if (!this.pollingInterval) {
          this.startPolling();
        }
        return data.trim();
      } else {
        throw new Error(`Error HTTP: ${response.status}`);
      }
    } catch (error) {
      // Manejar diferentes tipos de errores con mensajes más claros
      if (error.name === 'AbortError') {
        throw new Error('Tiempo de espera agotado. El Arduino no respondió. Verifica:\n• Que el Arduino esté encendido\n• Que estén en la misma red WiFi\n• Que la IP sea correcta');
      } else if (error.message === 'Network request failed' || error.message.includes('Network')) {
        this.isConnected = false; // Marcar como desconectado si hay error de red
        throw new Error('Error de conexión. La conexión con el Arduino se perdió.\n\nPor favor, desconéctate y vuelve a conectar.');
      } else {
        throw error;
      }
    }
  }

  /**
   * Desactivar el radar
   */
  async stopRadar() {
    if (!this.serverUrl) {
      throw new Error('No hay servidor configurado');
    }

    // Detener el polling INMEDIATAMENTE (antes de cualquier otra cosa)
    this.stopPolling();
    
    // Pequeña pausa para asegurar que el polling se haya detenido
    await new Promise(resolve => setTimeout(resolve, 10));

    try {
      // Crear un AbortController para timeout
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2000); // Timeout de 2 segundos
      
      // Enviar comando de detener al Arduino
      const response = await fetch(`${this.serverUrl}/stop`, {
        method: 'GET',
        headers: {
          'Accept': 'text/plain',
        },
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (response.ok) {
        const data = await response.text();
        return data.trim();
      } else {
        throw new Error(`Error HTTP: ${response.status}`);
      }
    } catch (error) {
      console.error('Error desactivando radar:', error);
      // Aún así, el polling ya está detenido
      // No lanzar error si es timeout, asumir que se detuvo
      if (error.name === 'AbortError') {
        console.log('Timeout al detener, pero el polling está detenido');
        return 'RADAR:OFF';
      }
      throw error;
    }
  }

  /**
   * Obtener estado del radar
   */
  async getStatus() {
    if (!this.serverUrl) {
      throw new Error('No hay servidor configurado');
    }

    try {
      const response = await fetch(`${this.serverUrl}/status`, {
        method: 'GET',
        headers: {
          'Accept': 'text/plain',
        },
      });

      if (response.ok) {
        const data = await response.text();
        return data.trim();
      } else {
        throw new Error(`Error HTTP: ${response.status}`);
      }
    } catch (error) {
      console.error('Error obteniendo estado:', error);
      throw error;
    }
  }

  /**
   * Verificar estado de conexión
   */
  getConnectionStatus() {
    return {
      isConnected: this.isConnected,
      serverUrl: this.serverUrl,
    };
  }
}

// Exportar instancia singleton
export default new WiFiService();

