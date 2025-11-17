// frontend/src/components/DeviceWizard/WizardStep1Network.tsx
import React from 'react';
import { NetworkConfig } from '../../types/deviceWizard';

interface WizardStep1NetworkProps {
  data: NetworkConfig;
  onUpdate: (data: Partial<NetworkConfig>) => void;
  onNext: () => void;
}

const WizardStep1Network: React.FC<WizardStep1NetworkProps> = ({ data, onUpdate, onNext }) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext();
  };

  const handleChange = (field: keyof NetworkConfig, value: string) => {
    onUpdate({ [field]: value });
  };

  return (
    <div className="wizard-step">
    <div className="step-header">
    <h3>Configuración de Red Local</h3>
    <p>Configure los parámetros de su red WiFi para el escaneo de dispositivos</p>
    </div>

    <form onSubmit={handleSubmit} className="network-form">
    <div className="form-group">
    <label htmlFor="ipRange">Rango de IP de la Red</label>
    <input
    type="text"
    id="ipRange"
    value={data.ipRange}
    onChange={(e) => handleChange('ipRange', e.target.value)}
    placeholder="Ej: 192.168.1.0/24"
    className="form-input"
    />
    <small className="form-help">
    Rango CIDR de su red local para el escaneo automático
    </small>
    </div>

    <div className="form-row">
    <div className="form-group">
    <label htmlFor="routerIp">IP del Router</label>
    <input
    type="text"
    id="routerIp"
    value={data.routerIp}
    onChange={(e) => handleChange('routerIp', e.target.value)}
    placeholder="Ej: 192.168.1.1"
    className="form-input"
    />
    </div>

    <div className="form-group">
    <label htmlFor="subnetMask">Máscara de Subred</label>
    <input
    type="text"
    id="subnetMask"
    value={data.subnetMask}
    onChange={(e) => handleChange('subnetMask', e.target.value)}
    placeholder="Ej: 255.255.255.0"
    className="form-input"
    />
    </div>
    </div>

    <div className="form-group">
    <label htmlFor="ssid">Nombre de Red WiFi (SSID)</label>
    <input
    type="text"
    id="ssid"
    value={data.ssid || ''}
    onChange={(e) => handleChange('ssid', e.target.value)}
    placeholder="Ej: MiRed_WiFi_5G"
    className="form-input"
    />
    </div>

    <div className="network-info">
    <h4>Recomendaciones:</h4>
    <ul>
    <li>✅ Use IPs fijas para cámaras y sensores críticos</li>
    <li>✅ Configure el rango de escaneo según su red</li>
    <li>✅ Verifique que los dispositivos estén en la misma red</li>
    </ul>
    </div>

    <div className="wizard-actions">
    <button type="submit" className="btn-primary">
    Escanear Dispositivos →
    </button>
    </div>
    </form>
    </div>
  );
};

export default WizardStep1Network;
