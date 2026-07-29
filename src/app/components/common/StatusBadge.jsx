'use client';

export default function StatusBadge({ text, active = true, style = {} }) {
  return (
    <div className="status-badge" style={{ ...style }}>
      <span 
        className="status-dot" 
        style={{ 
          background: active ? 'var(--accent-emerald)' : 'var(--text-muted)',
          boxShadow: active ? '0 0 8px var(--accent-emerald)' : 'none'
        }}
      ></span>
      <span style={{ color: active ? 'var(--accent-emerald)' : 'var(--text-muted)' }}>{text}</span>
    </div>
  );
}
