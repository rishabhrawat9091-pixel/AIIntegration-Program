'use client';

import { useState } from 'react';
import { Sparkles, Check, Calendar, DollarSign, Copy, Layers } from 'lucide-react';
import PlatformIcon from './common/PlatformIcon';

interface ReminderInfo {
  text: string;
  due: string;
}

interface PlatformMockData {
  platform: string;
  sender: string;
  subject: string;
  time: string;
  unreadCount: string;
  summary: string[];
  actionItem: string;
  reminder: ReminderInfo;
  quickReply: string;
}

const mockPlatformData: Record<string, PlatformMockData> = {
  gmail: {
    platform: 'Gmail',
    sender: 'Sarah Jenkins (VP Product)',
    subject: 'Re: Q3 Product Roadmap & Budget Approval',
    time: '10:42 AM',
    unreadCount: '3 Unread',
    summary: [
      'Sarah approved the $45K budget for the Q3 AI integration sprint.',
      'Requested updated Figma wireframes and security audit report before Friday.',
      'Offered to loop in DevOps team for API key provisioning.'
    ],
    actionItem: 'Send security audit report & finalized Figma link',
    reminder: {
      text: 'Follow up with Sarah re: DevOps API keys',
      due: 'Friday, 3:00 PM'
    },
    quickReply: 'Hi Sarah, thank you! I will send over the audit report and Figma link by Thursday EOD.'
  },
  whatsapp: {
    platform: 'WhatsApp',
    sender: 'Alex Riviera (Design Lead)',
    subject: 'Design System Sprint Group',
    time: '11:15 AM',
    unreadCount: '7 Unread',
    summary: [
      'Alex completed the dark mode color palette tokens and icons.',
      'Team agreed to test the Bento grid component on staging today at 4 PM.',
      'Need sign-off on the typography scale.'
    ],
    actionItem: 'Review Bento grid build on staging server',
    reminder: {
      text: 'Join Design Review Call on Google Meet',
      due: 'Today, 4:00 PM'
    },
    quickReply: 'Awesome work Alex! Testing staging build now and joining at 4 PM.'
  },
  outlook: {
    platform: 'Outlook',
    sender: 'Enterprise Client (Acme Corp)',
    subject: 'Contract Renewal & SLA Inquiries',
    time: '09:05 AM',
    unreadCount: '1 Unread',
    summary: [
      'Acme Corp wants to renew annual enterprise tier with 99.9% SLA guarantee.',
      'Requested custom data residency in EU region.',
      'Proposing a kickoff call on Monday next week.'
    ],
    actionItem: 'Draft EU Data Residency Addendum',
    reminder: {
      text: 'Schedule Acme Corp Enterprise Kickoff Meeting',
      due: 'Monday, 10:00 AM'
    },
    quickReply: 'Thank you for reaching out! We support EU residency natively. Let’s schedule Monday at 10 AM.'
  },
  telegram: {
    platform: 'Telegram',
    sender: 'Crypto & AI Devs Community',
    subject: 'Agentic Workflow Discussion Thread',
    time: '11:58 AM',
    unreadCount: '12 Unread',
    summary: [
      'Community discussion on low-latency LLM agent function calling.',
      'Recommended using local vector database indexing for message privacy.',
      'Shared open-source benchmark for multi-agent synthesis.'
    ],
    actionItem: 'Bookmark LLM vector indexing benchmark paper',
    reminder: {
      text: 'Review Agentic Benchmarks whitepaper',
      due: 'Tomorrow, 11:00 AM'
    },
    quickReply: 'Thanks for sharing! Reading the vector indexing paper now.'
  }
};

interface HeroMockupProps {
  onToast?: (msg: string) => void;
}

export default function HeroMockup({ onToast }: HeroMockupProps) {
  const [activePlatform, setActivePlatform] = useState<string>('gmail');
  const data = mockPlatformData[activePlatform];

  const handleCopyReply = () => {
    navigator.clipboard.writeText(data.quickReply);
    if (onToast) onToast('AI Draft copied to clipboard!');
  };

  return (
    <div className="hero-mockup-wrapper container">
      <div className="mockup-glow-effect"></div>
      <div className="mockup-container">
        <div className="mockup-header">
          <div className="window-dots">
            <span className="dot-red"></span>
            <span className="dot-yellow"></span>
            <span className="dot-green"></span>
          </div>
          <div className="mockup-title">
            <Layers size={16} />
            <span>OmniMind Workspace • Real-Time AI Agent Sync</span>
          </div>
          <div className="status-badge" style={{ fontSize: '0.75rem', padding: '2px 10px' }}>
            <span className="status-dot"></span> 4 Connected Channels
          </div>
        </div>

        <div className="mockup-body">
          {/* Sidebar Platform Tabs */}
          <div className="mockup-sidebar">
            <div className="sidebar-title">Connected Services</div>
            <div className="platform-tabs">
              {(['gmail', 'whatsapp', 'outlook', 'telegram'] as const).map(pKey => (
                <button 
                  key={pKey}
                  className={`platform-tab-btn ${activePlatform === pKey ? 'active' : ''}`}
                  onClick={() => setActivePlatform(pKey)}
                >
                  <div className="tab-left">
                    <PlatformIcon name={pKey} size={18} />
                    <span style={{ textTransform: 'capitalize' }}>{pKey}</span>
                  </div>
                  <span className="tab-badge">{mockPlatformData[pKey].unreadCount}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Main Workspace Display */}
          <div className="mockup-content">
            <div className="content-banner">
              <div className="banner-left">
                <div className="banner-avatar">
                  {data.sender.split(' ').map(n => n[0]).join('').substring(0, 2)}
                </div>
                <div className="banner-info">
                  <h4>{data.sender}</h4>
                  <p>{data.subject}</p>
                </div>
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{data.time}</div>
            </div>

            {/* AI Summary Box */}
            <div className="ai-summary-card">
              <div className="ai-card-header">
                <div className="ai-badge">
                  <Sparkles size={16} />
                  <span>AI Thread Summary</span>
                </div>
                <span className="tag-pill tag-urgent">Active Stream</span>
              </div>

              <ul className="summary-bullets">
                {data.summary.map((bullet, idx) => (
                  <li key={idx}>
                    <Check size={18} />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Items & Reminders */}
            <div className="mockup-actions-grid">
              <div className="action-box">
                <h5>
                  <DollarSign size={14} />
                  <span>Extracted Action Item</span>
                </h5>
                <p style={{ fontSize: '0.9rem', fontWeight: 600 }}>{data.actionItem}</p>
              </div>

              <div className="action-box">
                <h5>
                  <Calendar size={14} />
                  <span>Auto Calendar Reminder</span>
                </h5>
                <div className="reminder-item">
                  <span>{data.reminder.text}</span>
                  <span className="reminder-time">⏰ {data.reminder.due}</span>
                </div>
              </div>
            </div>

            {/* AI Draft Reply Box */}
            <div className="action-box" style={{ background: 'rgba(129, 140, 248, 0.06)', borderColor: 'rgba(129, 140, 248, 0.2)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                <h5 style={{ color: 'var(--accent-purple)', margin: 0 }}>AI Drafted Reply</h5>
                <button className="quick-reply-btn" onClick={handleCopyReply}>
                  <Copy size={14} />
                  <span>Copy Draft</span>
                </button>
              </div>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', fontStyle: 'italic' }}>
                "{data.quickReply}"
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
