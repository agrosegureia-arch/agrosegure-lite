import React from 'react';
import ModuleCard from './ModuleCard';
import { InfoIcon, WarningIcon, ErrorIcon } from './icons/DashboardIcons';

const NotificationItem = ({ icon: Icon, color, text, time }: { icon: React.ElementType, color: string, text: string, time: string }) => (
    <div className="flex items-center space-x-4 p-3 border-b border-[var(--border)]">
        <Icon className={`${color}`} />
        <div className="flex-1">
            <p className="text-sm text-[var(--text-primary)]">{text}</p>
        </div>
        <div className="text-xs text-[var(--text-muted)]">{time}</div>
    </div>
);


const NotificationsCard: React.FC = () => {
  return (
    <ModuleCard title="Notificaciones" accentTitle="del Sistema" subtitle="ÚLTIMAS ALERTAS Y EVENTOS" showPrefix={false}>
        <div className="flow-root">
            <div className="-my-3 divide-y divide-[var(--border)]">
                <NotificationItem 
                    icon={ErrorIcon}
                    color="text-[var(--danger)]"
                    text="Intrusión detectada en el perímetro sur. Alarma activada."
                    time="hace 2 min"
                />
                 <NotificationItem 
                    icon={WarningIcon}
                    color="text-[var(--warn)]"
                    text="Batería baja en Drone #3. Regresando a la base."
                    time="hace 15 min"
                />
                 <NotificationItem 
                    icon={InfoIcon}
                    color="text-[#38bdf8]"
                    text="El patrullaje programado del sector norte ha finalizado."
                    time="hace 1 hora"
                />
            </div>
        </div>
    </ModuleCard>
  );
};

export default NotificationsCard;