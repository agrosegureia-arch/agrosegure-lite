// frontend/src/components/DeviceWizard/DeviceWizard.tsx
import React, { useState } from 'react';
import { WizardData, DeviceWizardProps, NetworkConfig } from '../../types/deviceWizard';
import WizardStep1Network from './WizardStep1Network';
import WizardStep2Discovery from './WizardStep2Discovery';
import WizardStep3Cameras from './WizardStep3Cameras';
import WizardStep4Sensors from './WizardStep4Sensors';
import WizardStep5Review from './WizardStep5Review';
import './wizard.css';

const DeviceWizard: React.FC<DeviceWizardProps> = ({ isOpen, onClose, onComplete }) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [wizardData, setWizardData] = useState<WizardData>({
    network: {
      ipRange: '192.168.1.0/24',
      routerIp: '192.168.1.1',
      subnetMask: '255.255.255.0'
    },
    discoveredDevices: [],
    cameras: [],
    sensors: []
  });

  const steps = [
    { number: 1, title: 'Configuración de Red' },
    { number: 2, title: 'Escaneo de Dispositivos' },
    { number: 3, title: 'Configuración de Cámaras' },
    { number: 4, title: 'Configuración de Sensores' },
    { number: 5, title: 'Resumen y Confirmación' }
  ];

  const updateWizardData = <K extends keyof WizardData>(step: K, data: Partial<WizardData[K]>) => {
    setWizardData(prev => ({
      ...prev,
      [step]: Array.isArray(prev[step]) ? data : { ...prev[step], ...data }
    }));
  };

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 5));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  if (!isOpen) return null;

  return (
    <div className="wizard-overlay">
      <div className="wizard-container">
        {/* Header */}
        <div className="wizard-header">
          <h2>Configuración de Dispositivos AgroSegure</h2>
          <button className="wizard-close" onClick={onClose}>×</button>
        </div>

        {/* Progress Bar */}
        <div className="wizard-progress">
          {steps.map(step => (
            <div key={step.number} className="progress-step">
              <div className={`step-circle ${currentStep >= step.number ? 'active' : ''}`}>
                {step.number}
              </div>
              <span className="step-title">{step.title}</span>
            </div>
          ))}
        </div>

        {/* Content */}
        <div className="wizard-content">
          {currentStep === 1 && (
            <WizardStep1Network 
              data={wizardData.network}
              onUpdate={(data) => updateWizardData('network', data)}
              onNext={nextStep}
            />
          )}
          {currentStep === 2 && (
            <WizardStep2Discovery 
              data={wizardData}
              onUpdate={updateWizardData}
              onNext={nextStep}
              onBack={prevStep}
            />
          )}
          {currentStep === 3 && (
            <WizardStep3Cameras 
              data={wizardData}
              onUpdate={updateWizardData}
              onNext={nextStep}
              onBack={prevStep}
            />
          )}
          {currentStep === 4 && (
            <WizardStep4Sensors 
              data={wizardData}
              onUpdate={updateWizardData}
              onNext={nextStep}
              onBack={prevStep}
            />
          )}
          {currentStep === 5 && (
            <WizardStep5Review 
              data={wizardData}
              onComplete={onComplete}
              onBack={prevStep}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default DeviceWizard;
