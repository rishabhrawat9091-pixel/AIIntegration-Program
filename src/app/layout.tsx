import './globals.css';
import { Metadata } from 'next';
import { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'OmniMind AI - Universal AI Assistant for Gmail, WhatsApp, Outlook & Telegram',
  description: 'OmniMind AI connects your Gmail, WhatsApp, Outlook, and Telegram. Auto-generate thread summaries, extract action items, and set smart calendar reminders.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="dark">
      <body>
        {/* Ambient Glowing Blobs */}
        <div className="bg-glow-orb orb-1"></div>
        <div className="bg-glow-orb orb-2"></div>
        <div className="bg-glow-orb orb-3"></div>
        {children}
      </body>
    </html>
  );
}
