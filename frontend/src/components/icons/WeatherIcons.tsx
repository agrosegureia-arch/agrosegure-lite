import React from 'react';
import { SunIcon, CloudIcon, HumidityIcon } from './DashboardIcons';

export const PartlyCloudyIcon: React.FC<{ className?: string }> = ({ className }) => (
    <div className={`relative w-8 h-8 ${className}`}>
        <SunIcon className="absolute -top-1 -left-1 w-7 h-7 text-yellow-400" />
        <CloudIcon className="absolute -bottom-1 -right-1 w-7 h-7 text-white" />
    </div>
);

export const StormIcon: React.FC<{ className?: string }> = ({ className }) => (
    <div className={`relative w-8 h-8 ${className}`}>
        <CloudIcon className="w-full h-full text-gray-500" />
        <svg xmlns="http://www.w3.org/2000/svg" className="absolute bottom-[-2px] left-[35%] h-5 w-5 text-yellow-300" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
        </svg>
    </div>
);

// New Rainy Icon
export const RainyIcon: React.FC<{ className?: string }> = ({ className }) => (
    <div className={`relative w-8 h-8 ${className}`}>
        <CloudIcon className="w-full h-full text-gray-400" />
        <HumidityIcon className="absolute bottom-[-4px] left-[20%] w-4 h-4 text-cyan-400" />
        <HumidityIcon className="absolute bottom-[-2px] left-[55%] w-4 h-4 text-cyan-400 opacity-80" />
    </div>
);

// Wrapper for SunIcon for consistency in weekly forecast
export const SunnyIcon: React.FC<{ className?: string }> = ({ className }) => (
    <div className={`relative w-8 h-8 ${className}`}>
         <SunIcon className="w-full h-full text-yellow-400" />
    </div>
);

// Wrapper for CloudIcon for consistency in weekly forecast
export const CloudyIcon: React.FC<{ className?: string }> = ({ className }) => (
    <div className={`relative w-8 h-8 ${className}`}>
        <CloudIcon className="w-full h-full text-white" />
    </div>
);
