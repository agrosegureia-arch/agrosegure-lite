// frontend/src/services/deviceConfigService.ts
import { WizardData } from '../types/deviceWizard';

const API_BASE_URL = 'http://localhost:3001';

export const deviceConfigService = {
    async sendConfiguration(config: WizardData): Promise<void> {
        const token = localStorage.getItem('authToken');

        const response = await fetch(`${API_BASE_URL}/devices/bulk-configure`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(config)
        });

        if (!response.ok) {
            throw new Error('Error al enviar configuración al servidor');
        }

        return await response.json();
    },

    async testDeviceConnection(deviceId: string): Promise<boolean> {
        const token = localStorage.getItem('authToken');

        const response = await fetch(`${API_BASE_URL}/devices/${deviceId}/test`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        return response.ok;
    }
};
