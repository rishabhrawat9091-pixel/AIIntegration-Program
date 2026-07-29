'use client';

export default function ScenarioButton({ title, platform, desc, urgencyClass, isActive, onClick }) {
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
