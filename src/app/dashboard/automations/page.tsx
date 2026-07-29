'use client';

import { useState } from 'react';
import { Zap, Check, AlertCircle, Plus, Sparkles } from 'lucide-react';

interface Automation {
  id: string;
  name: string;
  platform: string;
  description: string;
  status: 'active' | 'paused';
  triggersCount: number;
}

export default function AutomationsPage() {
  const [automations, setAutomations] = useState<Automation[]>([
    {
      id: '1',
      name: 'Gmail Urgent Email Summarizer',
      platform: 'Gmail',
      description: 'Extracts action items from VIP client emails and drafts quick responses.',
      status: 'active',
      triggersCount: 48,
    },
    {
      id: '2',
      name: 'WhatsApp Meeting Schedule Sync',
      platform: 'WhatsApp',
      description: 'Parses meeting requests from team chats and updates calendar events.',
      status: 'active',
      triggersCount: 32,
    },
    {
      id: '3',
      name: 'Outlook SLA Contract Renewal Digest',
      platform: 'Outlook',
      description: 'Flags enterprise contract inquiries and notifies sales team.',
      status: 'paused',
      triggersCount: 15,
    },
    {
      id: '4',
      name: 'Telegram Developer Alpha Monitor',
      platform: 'Telegram',
      description: 'Monitors community channels for low-latency LLM paper benchmarks.',
      status: 'active',
      triggersCount: 94,
    },
  ]);

  const toggleAutomation = (id: string) => {
    setAutomations(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, status: item.status === 'active' ? 'paused' : 'active' }
          : item
      )
    );
  };

  return (
    <div className="automations-page">
      <div className="page-header">
        <div>
          <h2 className="page-title">AI Automations</h2>
          <p className="page-subtitle">Configure real-time trigger rules and AI workflows across your platforms.</p>
        </div>

        <button className="btn btn-primary btn-sm flex-center gap-2">
          <Plus size={16} />
          <span>New Automation</span>
        </button>
      </div>

      <div className="automations-grid">
        {automations.map(item => (
          <div key={item.id} className="auto-card">
            <div className="auto-card-top">
              <div className="auto-platform-badge">
                <Sparkles size={14} />
                <span>{item.platform}</span>
              </div>

              <button
                className={`toggle-switch ${item.status === 'active' ? 'active' : ''}`}
                onClick={() => toggleAutomation(item.id)}
                title={item.status === 'active' ? 'Pause Automation' : 'Activate Automation'}
              >
                <div className="toggle-thumb" />
              </button>
            </div>

            <h3 className="auto-card-title">{item.name}</h3>
            <p className="auto-card-desc">{item.description}</p>

            <div className="auto-card-footer">
              <span className={`status-indicator ${item.status}`}>
                {item.status === 'active' ? <Check size={12} /> : <AlertCircle size={12} />}
                {item.status === 'active' ? 'Active' : 'Paused'}
              </span>

              <span className="triggers-count">{item.triggersCount} executions</span>
            </div>
          </div>
        ))}
      </div>

      <style>{automationStyles}</style>
    </div>
  );
}

const automationStyles = `
.automations-page {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.page-title {
  font-size: 1.4rem;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.page-subtitle {
  font-size: 0.88rem;
  color: var(--text-secondary);
  margin-top: 4px;
}

.automations-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.auto-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  transition: border-color 0.2s, transform 0.2s;
}

.auto-card:hover {
  border-color: var(--border-glow);
  transform: translateY(-2px);
}

.auto-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.auto-platform-badge {
  display: flex;
  align-items: center;
  gap: 6px;
  background: var(--gradient-glow);
  border: 1px solid var(--border-glow);
  color: var(--accent-cyan);
  font-size: 0.78rem;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 99px;
}

.toggle-switch {
  width: 44px;
  height: 24px;
  border-radius: 99px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid var(--border-color);
  position: relative;
  cursor: pointer;
  transition: background 0.25s, border-color 0.25s;
}

.toggle-switch.active {
  background: var(--accent-cyan);
  border-color: var(--accent-cyan);
}

.toggle-thumb {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #ffffff;
  position: absolute;
  top: 2px;
  left: 2px;
  transition: transform 0.25s;
}

.toggle-switch.active .toggle-thumb {
  transform: translateX(20px);
}

.auto-card-title {
  font-size: 1.05rem;
  font-weight: 700;
  line-height: 1.3;
}

.auto-card-desc {
  font-size: 0.86rem;
  color: var(--text-secondary);
  line-height: 1.5;
  flex: 1;
}

.auto-card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 12px;
  border-top: 1px solid var(--border-color);
}

.status-indicator {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.78rem;
  font-weight: 600;
}

.status-indicator.active { color: var(--accent-emerald); }
.status-indicator.paused { color: var(--text-muted); }

.triggers-count {
  font-size: 0.8rem;
  color: var(--text-muted);
}

@media (max-width: 768px) {
  .automations-grid { grid-template-columns: 1fr; }
  .page-header { flex-direction: column; align-items: flex-start; }
}
`;
