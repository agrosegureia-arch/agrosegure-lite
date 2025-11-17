// frontend/src/components/DeviceWizard/WizardStep2Discovery.tsx
import React, { useState, useEffect } from 'react';
import { WizardData, DiscoveredDevice } from '../../types/deviceWizard';

interface WizardStep2DiscoveryProps {
  data: WizardData;
  onUpdate: <K extends keyof WizardData>(step: K, data: Partial<WizardData[K]>) => void;
  onNext: () => void;
  onBack: () => void;
}

const WizardStep2Discovery: React.FC<WizardStep2DiscoveryProps> = ({ data, onUpdate, onNext, onBack }) => {
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [scanProgress, setScanProgress] = useState<number>(0);

  const startDiscovery = () => {
    setIsScanning(true);
    setScanProgress(0);

    // Simulación de escaneo
    const interval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsScanning(false);

          // Dispositivos de ejemplo detectados
          const discoveredDevices = [
            {
              id: 'cam-1',
              type: 'camera',
              brand: 'Hikvision',
              model: 'DS-2CD2043G2-I',
              ip: '192.168.1.100',
              status: 'discovered',
              protocol: 'ONVIF'
            },
            {
              id: 'pir-1',
              type: 'sensor',
              brand: 'Tuya',
              model: 'PIR WiFi',
              ip: '192.168.1.101',
              status: 'discovered',
              protocol: 'MQTT'
            },
            {
              id: 'sensor-1',
              type: 'sensor',
              brand: 'Dragino',
              model: 'LSE01',
              ip: '192.168.1.102',
              status: 'discovered',
              protocol: 'LoRaWAN'
            }
          ];

          onUpdate('discoveredDevices', discoveredDevices);
          return 100;
        }
        return prev + 10;
      });
    }, 500);
  };

  useEffect(() => {
    startDiscovery();
  }, []);

  const handleDeviceToggle = (deviceId, enabled) => {
    const updatedDevices = data.discoveredDevices.map(device =>
    device.id === deviceId
    ? { ...device, enabled, configured: enabled }
    : device
    );
    onUpdate('discoveredDevices', updatedDevices);
  };

  const enabledDevices = data.discoveredDevices.filter(d => d.enabled);

  return (
    <div className="wizard-step">
    <div className="step-header">
    <h3>Escaneo de Dispositivos</h3>
    <p>Seleccione los dispositivos que desea configurar en AgroSegure</p>
    </div>

    {isScanning ? (
      <div className="scanning-container">
      <div className="scanning-animation">
      <div className="radar"></div>
      <p>Escaneando red {data.network.ipRange}...</p>
      </div>
      <div className="progress-bar">
      <div
      className="progress-fill"
      style={{ width: `${scanProgress}%` }}
      ></div>
      </div>
      <span className="progress-text">{scanProgress}% completado</span>
      </div>
    ) : (
      <div className="discovery-results">
      <div className="devices-found">
      <h4>Dispositivos Detectados ({data.discoveredDevices.length})</h4>

      {data.discoveredDevices.map(device => (
        <div key={device.id} className="device-card">
        <div className="device-info">
        <div className="device-icon">
        {device.type === 'camera' ? '📹' : '📡'}
        </div>
        <div className="device-details">
        <h5>{device.brand} {device.model}</h5>
        <p>IP: {device.ip} | Protocolo: {device.protocol}</p>
        </div>
        </div>
        <label className="toggle-switch">
        <input
        type="checkbox"
        checked={device.enabled || false}
        onChange={(e) => handleDeviceToggle(device.id, e.target.checked)}
        />
        <span className="toggle-slider"></span>
        </label>
        </div>
      ))}
      </div>

      <div className="selection-summary">
      <p>
      <strong>{enabledDevices.length}</strong> dispositivos seleccionados para configuración
      </p>
      </div>

      <div className="wizard-actions">
      <button type="button" className="btn-secondary" onClick={onBack}>
      ← Atrás
      </button>
      <button
      type="button"
      className="btn-primary"
      onClick={onNext}
      disabled={enabledDevices.length === 0}
      >
      Configurar Dispositivos →
      </button>
      </div>
      </div>
    )}
    </div>
  );
};

export default WizardStep2Discovery;
