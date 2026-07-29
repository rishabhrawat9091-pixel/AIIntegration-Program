'use client';

import PlatformIcon from '../common/PlatformIcon';

interface PlatformItem {
  name: string;
  key: string;
}

const platforms: PlatformItem[] = [
  { name: 'Gmail', key: 'gmail' },
  { name: 'WhatsApp', key: 'whatsapp' },
  { name: 'Outlook', key: 'outlook' },
  { name: 'Telegram', key: 'telegram' }
];

export default function PlatformChips() {
  return (
    <div className="hero-platforms">
      {platforms.map(p => (
        <div key={p.key} className="hero-platform-chip">
          <PlatformIcon name={p.key} size={20} />
          <span>{p.name}</span>
        </div>
      ))}
    </div>
  );
}
