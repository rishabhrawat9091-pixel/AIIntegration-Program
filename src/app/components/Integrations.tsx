'use client';

import { useState } from 'react';
import { Link2 } from 'lucide-react';
import IntegrationCard from './integrations/IntegrationCard';

interface IntegrationInfo {
  name: string;
  title: string;
  description: string;
  gradient: string;
  tag: string;
}

const cardData: IntegrationInfo[] = [
  {
    name: 'Gmail',
    title: 'Gmail Engine',
    description: 'Auto-parse inbox threads, highlight urgent client requests, and schedule Google Calendar reminders.',
    gradient: 'linear-gradient(90deg, #EA4335, #FBBC05)',
    tag: 'AES-256 Encrypted'
  },
  {
    name: 'WhatsApp',
    title: 'WhatsApp Business',
    description: 'Summarize 100+ message group chat threads into 3 bullet points with action items & reply drafts.',
    gradient: 'linear-gradient(90deg, #25D366, #128C7E)',
    tag: 'WebSockets Sync'
  },
  {
    name: 'Outlook',
    title: 'Microsoft Outlook',
    description: 'Extract enterprise meeting requests, contracts, and automatically sync to Microsoft Teams & Outlook Calendar.',
    gradient: 'linear-gradient(90deg, #0078D4, #00BCF2)',
    tag: 'Graph API'
  },
  {
    name: 'Telegram',
    title: 'Telegram Channels',
    description: 'Monitor developer groups, crypto updates, and channel broadcasts with automated instant daily digests.',
    gradient: 'linear-gradient(90deg, #229ED9, #0088CC)',
    tag: 'Bot API 6.0'
  }
];

interface IntegrationsProps {
  onToast?: (msg: string) => void;
}

export default function Integrations({ onToast }: IntegrationsProps) {
  const [states, setStates] = useState<Record<string, boolean>>({
    Gmail: true,
    WhatsApp: true,
    Outlook: true,
    Telegram: true,
  });

  const handleToggle = (platform: string) => {
    const nextState = !states[platform];
    setStates(prev => ({ ...prev, [platform]: nextState }));
    if (onToast) {
      if (nextState) {
        onToast(`${platform} connected & syncing live!`);
      } else {
        onToast(`${platform} connection paused.`);
      }
    }
  };

  return (
    <section className="integrations-section" id="integrations">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <Link2 size={16} />
            <span>1-Click OAuth Integration</span>
          </div>
          <h2>Connect Your Entire Communication Stack</h2>
          <p>Integrate seamlessly with Gmail, WhatsApp, Outlook, and Telegram. All channels sync with zero configuration.</p>
        </div>

        <div className="integrations-grid">
          {cardData.map(c => (
            <IntegrationCard 
              key={c.name}
              name={c.name}
              title={c.title}
              description={c.description}
              brandGradient={c.gradient}
              isChecked={states[c.name]}
              onToggle={handleToggle}
              tag={c.tag}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
