// frontend/src/types/deviceWizard.ts
export interface NetworkConfig {
    ipRange: string;
    routerIp: string;
    subnetMask: string;
    ssid?: string;
}

export interface DiscoveredDevice {
    id: string;
    type: 'camera' | 'sensor';
    brand: string;
    model: string;
    ip: string;
    status: 'discovered' | 'configured';
    protocol: 'ONVIF' | 'MQTT' | 'LoRaWAN' | 'WiFi';
    enabled?: boolean;
    configured?: boolean;
}

export interface CameraConfig {
    id: string;
    port: string;
    username: string;
    password: string;
    streamUrl: string;
    zone: string;
}

export interface SensorConfig {
    id: string;
    frequency: string;
    sensorType: string;
    zone: string;
    enableAlerts: boolean;
}

export interface WizardData {
    network: NetworkConfig;
    discoveredDevices: DiscoveredDevice[];
    cameras: CameraConfig[];
    sensors: SensorConfig[];
}

export interface DeviceWizardProps {
    isOpen: boolean;
    onClose: () => void;
    onComplete: (data: WizardData) => void;
}
