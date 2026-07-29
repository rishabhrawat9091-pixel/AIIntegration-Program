'use client';

import PlatformIcon from '../common/PlatformIcon';
import StatusBadge from '../common/StatusBadge';

interface IntegrationCardProps {
  name: string;
  title: string;
  description: string;
  brandGradient: string;
  isChecked: boolean;
  onToggle: (platform: string) => void;
  tag: string;
}

export default function IntegrationCard({ 
  name, 
  title, 
  description, 
  brandGradient, 
  isChecked, 
  onToggle, 
  tag 
}: IntegrationCardProps) {
  return (
    <div className="integration-card" style={{ '--card-brand-gradient': brandGradient } as React.CSSProperties}>
      <div className="card-top">
        <div className="brand-icon-box">
          <PlatformIcon name={name} size={28} />
        </div>
        <label className="toggle-switch">
          <input 
            type="checkbox" 
            checked={isChecked} 
            onChange={() => onToggle(name)} 
          />
          <span className="slider"></span>
        </label>
      </div>

      <h3>{title}</h3>
      <p>{description}</p>

      <div className="card-status-bar">
        <StatusBadge text={isChecked ? 'Connected & Syncing' : 'Paused'} active={isChecked} />
        <span>{tag}</span>
      </div>
    </div>
  );
}
