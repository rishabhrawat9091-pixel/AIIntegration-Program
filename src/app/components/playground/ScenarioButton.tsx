'use client';

interface ScenarioButtonProps {
  title: string;
  platform: string;
  desc: string;
  urgencyClass: string;
  isActive: boolean;
  onClick: () => void;
}

export default function ScenarioButton({ 
  title, 
  platform, 
  desc, 
  urgencyClass, 
  isActive, 
  onClick 
}: ScenarioButtonProps) {
  return (
    <button 
      className={`scenario-btn ${isActive ? 'active' : ''}`}
      onClick={onClick}
    >
      <div className="sc-title">
        <span>{title}</span>
        <span className={`tag-pill ${urgencyClass}`}>{platform}</span>
      </div>
      <div className="sc-desc">{desc}</div>
    </button>
  );
}
