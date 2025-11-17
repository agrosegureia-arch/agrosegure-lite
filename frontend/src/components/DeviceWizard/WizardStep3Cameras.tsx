// frontend/src/components/DeviceWizard/WizardStep3Cameras.tsx
import React from 'react';
import { WizardData, CameraConfig } from '../../types/deviceWizard';

interface WizardStep3CamerasProps {
  data: WizardData;
  onUpdate: <K extends keyof WizardData>(step: K, data: Partial<WizardData[K]>) => void;
  onNext: () => void;
  onBack: () => void;
}

const WizardStep3Cameras: React.FC<WizardStep3CamerasProps> = ({ data, onUpdate, onNext, onBack }) => {
  const cameras = data.discoveredDevices.filter(d => d.type === 'camera' && d.enabled);

  const updateCameraConfig = (cameraId: string, field: keyof CameraConfig, value: string) => {
    const updatedCameras = data.cameras.map(cam =>
    cam.id === cameraId ? { ...cam, [field]: value } : cam
    );
    onUpdate('cameras', updatedCameras);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext();
  };

  if (cameras.length === 0) {
    return (
      <div className="wizard-step">
      <div className="step-header">
      <h3>Configuración de Cámaras</h3>
      <p>No hay cámaras seleccionadas para configurar</p>
      </div>
      <div className="wizard-actions">
      <button type="button" className="btn-secondary" onClick={onBack}>
      ← Atrás
      </button>
      <button type="button" className="btn-primary" onClick={onNext}>
      Continuar a Sensores →
      </button>
      </div>
      </div>
    );
  }

  return (
    <div className="wizard-step">
    <div className="step-header">
    <h3>Configuración de Cámaras IP</h3>
    <p>Configure las credenciales y parámetros de sus cámaras de seguridad</p>
    </div>

    <form onSubmit={handleSubmit}>
    {cameras.map((camera, index) => (
      <div key={camera.id} className="device-config-section">
      <h4>Cámara {index + 1}: {camera.brand} {camera.model}</h4>

      <div className="form-row">
      <div className="form-group">
      <label>Dirección IP</label>
      <input
      type="text"
      value={camera.ip}
      readOnly
      className="form-input"
      style={{ background: '#f9fafb' }}
      />
      </div>

      <div className="form-group">
      <label>Puerto RTSP</label>
      <input
      type="number"
      defaultValue="554"
      className="form-input"
      onChange={(e) => updateCameraConfig(camera.id, 'port', e.target.value)}
      />
      </div>
      </div>

      <div className="form-row">
      <div className="form-group">
      <label>Usuario</label>
      <input
      type="text"
      placeholder="admin"
      className="form-input"
      onChange={(e) => updateCameraConfig(camera.id, 'username', e.target.value)}
      />
      </div>

      <div className="form-group">
      <label>Contraseña</label>
      <input
      type="password"
      placeholder="••••••••"
      className="form-input"
      onChange={(e) => updateCameraConfig(camera.id, 'password', e.target.value)}
      />
      </div>
      </div>

      <div className="form-group">
      <label>URL de Stream RTSP</label>
      <input
      type="text"
      placeholder={`rtsp://${camera.ip}:554/stream`}
      className="form-input"
      onChange={(e) => updateCameraConfig(camera.id, 'streamUrl', e.target.value)}
      />
      <small className="form-help">
      Ej: rtsp://admin:password@192.168.1.100:554/Streaming/Channels/101
      </small>
      </div>

      <div className="form-group">
      <label>Zona de Monitoreo</label>
      <select
      className="form-input"
      onChange={(e) => updateCameraConfig(camera.id, 'zone', e.target.value)}
      >
      <option value="">Seleccionar zona...</option>
      <option value="entrada">Entrada Principal</option>
      <option value="cultivo">Zona de Cultivo</option>
      <option value="ganado">Corral de Ganado</option>
      <option value="almacen">Almacén</option>
      </select>
      </div>

      {index < cameras.length - 1 && <hr className="device-separator" />}
      </div>
    ))}

    <div className="wizard-actions">
    <button type="button" className="btn-secondary" onClick={onBack}>
    ← Atrás
    </button>
    <button type="submit" className="btn-primary">
    Configurar Sensores →
    </button>
    </div>
    </form>
    </div>
  );
};

export default WizardStep3Cameras;
