// frontend/src/components/SetupWizard.tsx
import React, { useState } from 'react';
import DeviceWizard from './DeviceWizard/DeviceWizard';

const SetupWizard: React.FC = () => {
  const [isWizardOpen, setIsWizardOpen] = useState(false);

  const handleWizardComplete = (configData: any) => {
    console.log('Configuración completada:', configData);
    setIsWizardOpen(false);
    alert('¡Configuración completada exitosamente! Los dispositivos están siendo configurados.');
  };

  return (
    <>
    <button
    onClick={() => setIsWizardOpen(true)}
    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors duration-200 shadow-lg hover:shadow-xl flex items-center gap-2 text-sm"
    >
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
    </svg>
    Configurar Dispositivos
    </button>

    <DeviceWizard
    isOpen={isWizardOpen}
    onClose={() => setIsWizardOpen(false)}
    onComplete={handleWizardComplete}
    />
    </>
  );
};

export default SetupWizard;
