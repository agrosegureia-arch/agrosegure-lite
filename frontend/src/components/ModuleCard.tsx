import React from 'react';

interface ModuleCardProps {
  title: string;
  accentTitle?: string;
  subtitle: string;
  onClick?: () => void;
  children: React.ReactNode;
  showPrefix?: boolean;
}

const ModuleCard: React.FC<ModuleCardProps> = ({ title, accentTitle, subtitle, onClick, children, showPrefix = true }) => {
  const isClickable = !!onClick;
  
  return (
    <div 
      className={`module-card p-6 flex flex-col h-full ${isClickable ? 'cursor-pointer' : ''}`}
      onClick={onClick}
    >
      <div className="flex items-center mb-1">
        <h2 className="text-xl font-bold text-white">
          {showPrefix && <span>AgroSegure </span>}
          {accentTitle ? (
              <>
                  <span>{title} </span>
                  <span style={{ color: 'var(--accent)' }}>{accentTitle}</span>
              </>
          ) : (
              <span style={{ color: 'var(--accent)' }}>{title}</span>
          )}
        </h2>
      </div>
      <p className="text-xs text-[var(--text-muted)] mb-4 font-semibold tracking-wider">{subtitle}</p>
      <div className="flex-1 flex flex-col">
        {children}
      </div>
    </div>
  );
};

export default ModuleCard;