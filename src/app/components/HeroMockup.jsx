'use client';

import { useState } from 'react';
import { Sparkles, Check, Calendar, DollarSign, Copy, Layers } from 'lucide-react';

const mockPlatformData = {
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

export default function HeroMockup({ onToast }) {
  const [activePlatform, setActivePlatform] = useState('gmail');
  const data = mockPlatformData[activePlatform];

  const handleCopyReply = () => {
    navigator.clipboard.writeText(data.quickReply);
    if (onToast) onToast('AI Draft copied to clipboard!');
  };

  return (
    <div className="hero-mockup-wrapper container">
      <div className="mockup-glow-effect"></div>
      <div className="mockup-container">
        {/* Mockup Header */}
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
              <button 
                className={`platform-tab-btn ${activePlatform === 'gmail' ? 'active' : ''}`}
                onClick={() => setActivePlatform('gmail')}
              >
                <div className="tab-left">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="#EA4335">
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                  </svg>
                  <span>Gmail</span>
                </div>
                <span className="tab-badge">3 Unread</span>
              </button>

              <button 
                className={`platform-tab-btn ${activePlatform === 'whatsapp' ? 'active' : ''}`}
                onClick={() => setActivePlatform('whatsapp')}
              >
                <div className="tab-left">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="#25D366">
                    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2z"/>
                  </svg>
                  <span>WhatsApp</span>
                </div>
                <span className="tab-badge">7 Unread</span>
              </button>

              <button 
                className={`platform-tab-btn ${activePlatform === 'outlook' ? 'active' : ''}`}
                onClick={() => setActivePlatform('outlook')}
              >
                <div className="tab-left">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="#0078D4">
                    <path d="M1 17.5l9 4.5v-10L1 7.5v10zm11 4.5l11-5.5v-10l-11 5.5v10zM12 2L1 7.5l11 5.5 11-5.5L12 2z"/>
                  </svg>
                  <span>Outlook</span>
                </div>
                <span className="tab-badge">1 Unread</span>
              </button>

              <button 
                className={`platform-tab-btn ${activePlatform === 'telegram' ? 'active' : ''}`}
                onClick={() => setActivePlatform('telegram')}
              >
                <div className="tab-left">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="#229ED9">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.75-.55 2.94-1.28 4.9-2.12 5.88-2.53 2.8-1.16 3.38-1.36 3.76-1.37.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/>
                  </svg>
                  <span>Telegram</span>
                </div>
                <span className="tab-badge">12 Unread</span>
              </button>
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

            {/* AI Analysis Summary Box */}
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
