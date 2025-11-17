// frontend/src/components/DeviceWizard/WizardStep5Review.tsx
import React, { useState } from 'react';
import { WizardData } from '../../types/deviceWizard';

interface WizardStep5ReviewProps {
  data: WizardData;
  onComplete: (data: WizardData) => void;
  onBack: () => void;
}

const WizardStep5Review: React.FC<WizardStep5ReviewProps> = ({ data, onComplete, onBack }) => {
  const [isConfiguring, setIsConfiguring] = useState<boolean>(false);
  const [configProgress, setConfigProgress] = useState<number>(0);

  const handleComplete = async () => {
    setIsConfiguring(true);
    setConfigProgress(0);

    // Simulación de configuración progresiva
    const interval = setInterval(() => {
      setConfigProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsConfiguring(false);
          onComplete(data);
          return 100;
        }
        return prev + 10;
      });
    }, 300);
  };

  const enabledCameras = data.cameras.length;
  const enabledSensors = data.sensors.length;
  const totalDevices = enabledCameras + enabledSensors;

  return (
    <div className="wizard-step">
      <div className="step-header">
        <h3>Resumen de Configuración</h3>
        <p>Revise la configuración antes de aplicar los cambios</p>
      </div>

      {/* Resumen de Red */}
      <div className="review-section">
        <h4 className="review-title">🌐 Configuración de Red</h4>
        <div className="review-grid">
          <div className="review-item">
            <span className="review-label">Rango IP:</span>
            <span className="review-value">{data.network.ipRange}</span>
          </div>
          <div className="review-item">
            <span className="review-label">Router:</span>
            <span className="review-value">{data.network.routerIp}</span>
          </div>
          <div className="review-item">
            <span className="review-label">Máscara:</span>
            <span className="review-value">{data.network.subnetMask}</span>
          </div>
          {data.network.ssid && (
            <div className="review-item">
              <span className="review-label">SSID:</span>
              <span className="review-value">{data.network.ssid}</span>
            </div>
          )}
        </div>
      </div>

      {/* Resumen de Dispositivos */}
      <div className="review-section">
        <h4 className="review-title">📡 Dispositivos Detectados</h4>
        <div className="device-summary">
          <div className="summary-card">
            <div className="summary-icon">📹</div>
            <div className="summary-content">
              <div className="summary-number">{enabledCameras}</div>
              <div className="summary-label">Cámaras</div>
            </div>
          </div>
          <div className="summary-card">
            <div className="summary-icon">📡</div>
            <div className="summary-content">
              <div className="summary-number">{enabledSensors}</div>
              <div className="summary-label">Sensores</div>
            </div>
          </div>
          <div className="summary-card">
            <div className="summary-icon">✅</div>
            <div className="summary-content">
              <div className="summary-number">{totalDevices}</div>
              <div className="summary-label">Total</div>
            </div>
          </div>
        </div>
      </div>

      {/* Detalle de Cámaras */}
      {enabledCameras > 0 && (
        <div className="review-section">
          <h4 className="review-title">📹 Cámaras Configuradas</h4>
          {data.cameras.map((camera, index) => (
            <div key={camera.id} className="device-detail">
              <div className="device-detail-header">
                <span className="device-number">#{index + 1}</span>
                <span className="device-id">{camera.id}</span>
              </div>
              <div className="device-detail-grid">
                <div><strong>Puerto:</strong> {camera.port}</div>
                <div><strong>Usuario:</strong> {camera.username}</div>
                <div><strong>Zona:</strong> {camera.zone}</div>
                <div><strong>Stream:</strong> {camera.streamUrl}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Detalle de Sensores */}
      {enabledSensors > 0 && (
        <div className="review-section">
          <h4 className="review-title">📡 Sensores Configurados</h4>
          {data.sensors.map((sensor, index) => (
            <div key={sensor.id} className="device-detail">
              <div className="device-detail-header">
                <span className="device-number">#{index + 1}</span>
                <span className="device-id">{sensor.id}</span>
              </div>
              <div className="device-detail-grid">
                <div><strong>Tipo:</strong> {sensor.sensorType}</div>
                <div><strong>Frecuencia:</strong> {sensor.frequency}</div>
                <div><strong>Zona:</strong> {sensor.zone}</div>
                <div><strong>Alertas:</strong> {sensor.enableAlerts ? 'Activadas' : 'Desactivadas'}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Progreso de Configuración */}
      {isConfiguring && (
        <div className="config-progress">
          <div className="progress-circle">
            <div className="circle-bg"></div>
            <div className="circle-progress" style={{ transform: `rotate(${configProgress * 3.6}deg)` }}></div>
            <div className="progress-text">{configProgress}%</div>
          </div>
          <p>Configurando dispositivos...</p>
        </div>
      )}

      {/* Nota Final */}
      {!isConfiguring && (
        <div className="completion-note">
          <p>
            ✅ Se configurarán <strong>{totalDevices} dispositivos</strong> en su red local.
            Este proceso puede tardar unos minutos.
          </p>
        </div>
      )}

      {/* Acciones */}
      <div className="wizard-actions">
        <button onClick={onBack} className="btn-secondary" disabled={isConfiguring}>
          ← Volver
        </button>
        <button 
          onClick={handleComplete} 
          className="btn-primary"
          disabled={isConfiguring || totalDevices === 0}
        >
          {isConfiguring ? 'Configurando...' : 'Aplicar Configuración ✓'}
        </button>
      </div>
    </div>
  );
};

export default WizardStep5Review;
