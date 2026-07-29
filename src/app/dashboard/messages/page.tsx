'use client';

import { useState } from 'react';
import { Search, Filter, Mail, MessageSquare, Send, Calendar, Clock } from 'lucide-react';

interface UnifiedMessage {
  id: string;
  sender: string;
  platform: 'Gmail' | 'WhatsApp' | 'Outlook' | 'Telegram';
  subject: string;
  summary: string;
  time: string;
  actionItem: string;
  urgency: 'high' | 'normal' | 'low';
}

export default function MessagesPage() {
  const [activePlatform, setActivePlatform] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const messages: UnifiedMessage[] = [
    {
      id: '1',
      sender: 'Sarah Jenkins (VP Product)',
      platform: 'Gmail',
      subject: 'Re: Q3 Product Roadmap & Budget Approval',
      summary: 'Approved $45K budget for Q3 AI sprint. Requested updated Figma wireframes and security audit report before Friday.',
      time: '10:42 AM',
      actionItem: 'Send security audit report & finalized Figma link',
      urgency: 'high',
    },
    {
      id: '2',
      sender: 'Alex Riviera (Design Lead)',
      platform: 'WhatsApp',
      subject: 'Design System Sprint Group',
      summary: 'Completed dark mode color tokens. Testing Bento grid on staging today at 4 PM.',
      time: '11:15 AM',
      actionItem: 'Review Bento grid build on staging server',
      urgency: 'normal',
    },
    {
      id: '3',
      sender: 'Acme Corp Enterprise',
      platform: 'Outlook',
      subject: 'Contract Renewal & SLA Inquiries',
      summary: 'Wants to renew annual enterprise tier with 99.9% SLA guarantee. Requested EU data residency addendum.',
      time: '09:05 AM',
      actionItem: 'Draft EU Data Residency Addendum',
      urgency: 'high',
    },
    {
      id: '4',
      sender: 'Crypto & AI Devs',
      platform: 'Telegram',
      subject: 'Agentic Workflow Discussion Thread',
      summary: 'Community discussion on low-latency LLM agent function calling and vector indexing.',
      time: '11:58 AM',
      actionItem: 'Bookmark LLM vector indexing benchmark paper',
      urgency: 'low',
    },
  ];

  const filteredMessages = messages.filter(msg => {
    const matchesPlatform = activePlatform === 'all' || msg.platform.toLowerCase() === activePlatform.toLowerCase();
    const matchesSearch =
      msg.sender.toLowerCase().includes(searchQuery.toLowerCase()) ||
      msg.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      msg.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesPlatform && matchesSearch;
  });

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'Gmail': return <Mail size={16} style={{ color: '#ea4335' }} />;
      case 'WhatsApp': return <MessageSquare size={16} style={{ color: '#25d366' }} />;
      case 'Outlook': return <Mail size={16} style={{ color: '#0078d4' }} />;
      case 'Telegram': return <Send size={16} style={{ color: '#229ed9' }} />;
      default: return <MessageSquare size={16} />;
    }
  };

  return (
    <div className="messages-page">
      <div className="page-header">
        <div>
          <h2 className="page-title">Unified AI Inbox</h2>
          <p className="page-subtitle">AI-synthesized messages and automated action items from all your apps.</p>
        </div>

        <div className="search-bar">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="Search messages, senders, or subjects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="filter-tabs">
        {['all', 'gmail', 'whatsapp', 'outlook', 'telegram'].map(tab => (
          <button
            key={tab}
            className={`filter-tab ${activePlatform === tab ? 'active' : ''}`}
            onClick={() => setActivePlatform(tab)}
          >
            <Filter size={14} />
            <span>{tab.toUpperCase()}</span>
          </button>
        ))}
      </div>

      {/* Message List */}
      <div className="messages-list">
        {filteredMessages.length === 0 ? (
          <div className="empty-state">
            <p>No messages found for this filter.</p>
          </div>
        ) : (
          filteredMessages.map(msg => (
            <div key={msg.id} className="msg-card">
              <div className="msg-card-header">
                <div className="msg-sender-info">
                  <div className="msg-platform-icon">
                    {getPlatformIcon(msg.platform)}
                  </div>
                  <div>
                    <h3 className="msg-sender">{msg.sender}</h3>
                    <span className="msg-subject">{msg.subject}</span>
                  </div>
                </div>

                <div className="msg-meta">
                  <span className={`urgency-pill ${msg.urgency}`}>
                    {msg.urgency.toUpperCase()}
                  </span>
                  <span className="msg-time">
                    <Clock size={12} />
                    {msg.time}
                  </span>
                </div>
              </div>

              <p className="msg-summary">{msg.summary}</p>

              <div className="msg-action-box">
                <div className="action-title">
                  <Calendar size={14} />
                  <span>AI Action Item</span>
                </div>
                <p className="action-text">{msg.actionItem}</p>
              </div>
            </div>
          ))
        )}
      </div>

      <style>{messageStyles}</style>
    </div>
  );
}

const messageStyles = `
.messages-page {
  display: flex;
  flex-direction: column;
  gap: 20px;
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

.search-bar {
  position: relative;
  width: 300px;
}

.search-icon {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-muted);
}

.search-input {
  width: 100%;
  padding: 10px 14px 10px 38px;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  color: var(--text-primary);
  font-size: 0.88rem;
  outline: none;
  transition: border-color 0.2s;
}

.search-input:focus {
  border-color: var(--accent-cyan);
}

.filter-tabs {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  padding-bottom: 4px;
}

.filter-tab {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: 99px;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s, color 0.2s, border-color 0.2s;
}

.filter-tab:hover { background: var(--bg-glass); color: var(--text-primary); }
.filter-tab.active {
  background: var(--gradient-glow);
  border-color: var(--border-glow);
  color: var(--accent-cyan);
}

.messages-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.empty-state {
  padding: 40px;
  text-align: center;
  color: var(--text-muted);
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
}

.msg-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  transition: border-color 0.2s, transform 0.2s;
}

.msg-card:hover {
  border-color: var(--border-glow);
  transform: translateY(-2px);
}

.msg-card-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}

.msg-sender-info {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.msg-platform-icon {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--bg-glass);
  border: 1px solid var(--border-color);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.msg-sender {
  font-size: 1rem;
  font-weight: 700;
}

.msg-subject {
  font-size: 0.84rem;
  color: var(--text-secondary);
  display: block;
  margin-top: 2px;
}

.msg-meta {
  display: flex;
  align-items: center;
  gap: 10px;
}

.urgency-pill {
  font-size: 0.72rem;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: 99px;
}

.urgency-pill.high {
  background: rgba(251, 113, 133, 0.15);
  color: var(--accent-rose);
  border: 1px solid rgba(251, 113, 133, 0.3);
}

.urgency-pill.normal {
  background: rgba(56, 189, 248, 0.15);
  color: var(--accent-cyan);
  border: 1px solid rgba(56, 189, 248, 0.3);
}

.urgency-pill.low {
  background: rgba(100, 116, 139, 0.15);
  color: var(--text-muted);
  border: 1px solid var(--border-color);
}

.msg-time {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 0.78rem;
  color: var(--text-muted);
}

.msg-summary {
  font-size: 0.9rem;
  color: var(--text-secondary);
  line-height: 1.5;
}

.msg-action-box {
  background: var(--bg-glass);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.action-title {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--accent-cyan);
}

.action-text {
  font-size: 0.86rem;
  color: var(--text-primary);
  font-weight: 500;
}

@media (max-width: 768px) {
  .page-header { flex-direction: column; align-items: flex-start; }
  .search-bar { width: 100%; }
  .msg-card-header { flex-direction: column; }
}
`;
