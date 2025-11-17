// frontend/src/components/DeviceWizard/WizardStep4Sensors.tsx
import React from 'react';
import { WizardData, SensorConfig } from '../../types/deviceWizard';

interface WizardStep4SensorsProps {
  data: WizardData;
  onUpdate: <K extends keyof WizardData>(step: K, data: Partial<WizardData[K]>) => void;
  onNext: () => void;
  onBack: () => void;
}

const WizardStep4Sensors: React.FC<WizardStep4SensorsProps> = ({ data, onUpdate, onNext, onBack }) => {
  const sensors = data.discoveredDevices.filter(d => d.type === 'sensor' && d.enabled);

  const updateSensorConfig = (sensorId: string, field: keyof SensorConfig, value: string | boolean) => {
    const updatedSensors = data.sensors.map(sensor =>
    sensor.id === sensorId ? { ...sensor, [field]: value } : sensor
    );
    onUpdate('sensors', updatedSensors);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext();
  };

  const getSensorIcon = (protocol: string) => {
    switch (protocol) {
      case 'MQTT': return '📡';
      case 'LoRaWAN': return '📶';
      case 'WiFi': return '📶';
      default: return '🔍';
    }
  };

  if (sensors.length === 0) {
    return (
      <div className="wizard-step">
      <div className="step-header">
      <h3>Configuración de Sensores</h3>
      <p>No hay sensores seleccionados para configurar</p>
      </div>
      <div className="wizard-actions">
      <button type="button" className="btn-secondary" onClick={onBack}>
      ← Atrás
      </button>
      <button type="button" className="btn-primary" onClick={onNext}>
      Ver Resumen →
      </button>
      </div>
      </div>
    );
  }

  return (
    <div className="wizard-step">
    <div className="step-header">
    <h3>Configuración de Sensores IoT</h3>
    <p>Configure los parámetros de sus sensores agrícolas y de seguridad</p>
    </div>

    <form onSubmit={handleSubmit}>
    {sensors.map((sensor, index) => (
      <div key={sensor.id} className="device-config-section">
      <div className="sensor-header">
      <span className="sensor-icon">{getSensorIcon(sensor.protocol)}</span>
      <h4>Sensor {index + 1}: {sensor.brand} {sensor.model}</h4>
      <span className="sensor-protocol">{sensor.protocol}</span>
      </div>

      <div className="form-row">
      <div className="form-group">
      <label>Dirección IP/ID</label>
      <input
      type="text"
      value={sensor.ip || sensor.id}
      readOnly
      className="form-input"
      style={{ background: '#f9fafb' }}
      />
      </div>

      <div className="form-group">
      <label>Frecuencia de Lectura</label>
      <select
      className="form-input"
      onChange={(e) => updateSensorConfig(sensor.id, 'frequency', e.target.value)}
      >
      <option value="realtime">Tiempo Real</option>
      <option value="1min">Cada 1 minuto</option>
      <option value="5min">Cada 5 minutos</option>
      <option value="15min">Cada 15 minutos</option>
      <option value="1h">Cada 1 hora</option>
      </select>
      </div>
      </div>

      <div className="form-group">
      <label>Tipo de Sensor</label>
      <select
      className="form-input"
      onChange={(e) => updateSensorConfig(sensor.id, 'sensorType', e.target.value)}
      >
      <option value="">Seleccionar tipo...</option>
      <option value="pir">Movimiento (PIR)</option>
      <option value="soil_moisture">Humedad del Suelo</option>
      <option value="temperature">Temperatura</option>
      <option value="humidity">Humedad Ambiental</option>
      <option value="ph">pH del Suelo</option>
      <option value="gps">GPS Tracking</option>
      <option value="gateway">Gateway LoRaWAN</option>
      </select>
      </div>

      <div className="form-group">
      <label>Zona de Monitoreo</label>
      <select
      className="form-input"
      onChange={(e) => updateSensorConfig(sensor.id, 'zone', e.target.value)}
      >
      <option value="">Seleccionar zona...</option>
      <option value="perimetro">Perímetro</option>
      <option value="cultivo_norte">Cultivo Norte</option>
      <option value="cultivo_sur">Cultivo Sur</option>
      <option value="corral_ganado">Corral de Ganado</option>
      <option value="almacen_granos">Almacén de Granos</option>
      <option value="entrada_principal">Entrada Principal</option>
      </select>
      </div>

      <div className="form-group">
      <label className="checkbox-label">
      <input
      type="checkbox"
      onChange={(e) => updateSensorConfig(sensor.id, 'enableAlerts', e.target.checked)}
      />
      <span className="checkmark"></span>
      Habilitar alertas para este sensor
      </label>
      </div>

      {index < sensors.length - 1 && <hr className="device-separator" />}
      </div>
    ))}

    <div className="sensor-tips">
    <h4>💡 Consejos de Configuración</h4>
    <ul>
    <li><strong>Sensores PIR:</strong> Configure en zonas de paso frecuente</li>
    <li><strong>Sensores de Suelo:</strong> Distribuya estratégicamente en el cultivo</li>
    <li><strong>Gateways LoRaWAN:</strong> Ubique en posición central para mejor cobertura</li>
    </ul>
    </div>

    <div className="wizard-actions">
    <button type="button" className="btn-secondary" onClick={onBack}>
    ← Atrás
    </button>
    <button type="submit" className="btn-primary">
    Ver Resumen →
    </button>
    </div>
    </form>
    </div>
  );
};

export default WizardStep4Sensors;
