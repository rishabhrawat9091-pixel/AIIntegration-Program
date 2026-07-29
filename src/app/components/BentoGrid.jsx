'use client';

import { FileText, Calendar, Edit3, Search, ShieldCheck, Zap } from 'lucide-react';

export default function BentoGrid() {
  return (
    <section className="bento-section" id="features">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">BENTO GRID ARCHITECTURE</div>
          <h2>Built for Speed, Clarity, and Focus</h2>
          <p>Everything you need to master your communications without opening 10 different tabs.</p>
        </div>

        <div className="bento-grid">
          {/* Card 1 (Large 2 cols): Summarizer */}
          <div className="bento-card bento-col-2">
            <div>
              <div className="bento-icon">
                <FileText size={24} />
              </div>
              <h3>Instant Multi-Platform Thread Summarization</h3>
              <p>Our agentic LLM model compresses 30-message email chains and fast-moving WhatsApp group chats into concise, bulleted summaries with key takeaways and sentiment tags.</p>
            </div>

            <div className="bento-preview-widget">
              <div className="summarizer-demo">
                <div className="demo-item">
                  <span>📧 <strong>Gmail</strong>: Client Budget Approval ($45K)</span>
                  <span className="tag-pill tag-urgent">Urgent</span>
                </div>
                <div className="demo-item">
                  <span>💬 <strong>WhatsApp</strong>: Hackathon Meetup @ 10 AM</span>
                  <span className="tag-pill tag-calendar">Calendar</span>
                </div>
                <div className="demo-item">
                  <span>✈️ <strong>Outlook</strong>: Flight BA-204 Confirmed</span>
                  <span className="tag-pill tag-done">Verified</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Natural Language Reminders */}
          <div className="bento-card">
            <div>
              <div className="bento-icon">
                <Calendar size={24} />
              </div>
              <h3>Natural Language Reminder Engine</h3>
              <p>Understands context like "Remind me next Tuesday at 3 PM to review the proposal" and syncs directly with Google Calendar & Outlook Calendar.</p>
            </div>

            <div className="bento-preview-widget">
              <div className="reminder-item">
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.85rem' }}>Review Proposal</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Auto-detected from Email</div>
                </div>
                <span className="reminder-time">Tue, 3:00 PM</span>
              </div>
            </div>
          </div>

          {/* Card 3: Tone-Matching Drafting */}
          <div className="bento-card">
            <div>
              <div className="bento-icon">
                <Edit3 size={24} />
              </div>
              <h3>Tone-Matching Auto Drafting</h3>
              <p>Generates professional email replies and friendly WhatsApp messages matching your personal writing style in one click.</p>
            </div>

            <div className="bento-preview-widget">
              <div className="quick-reply-btn" style={{ width: '100%', justifyContent: 'center' }}>
                <span>✍️ 1-Click Smart Reply</span>
              </div>
            </div>
          </div>

          {/* Card 4 (Large 2 cols): Cross-App Unified Search */}
          <div className="bento-card bento-col-2">
            <div>
              <div className="bento-icon">
                <Search size={24} />
              </div>
              <h3>Cross-App Universal Search</h3>
              <p>Never lose a file or message again. Ask queries like "Where did Alex send the invoice draft link?" and OmniMind searches Gmail, WhatsApp, Outlook, and Telegram simultaneously!</p>
            </div>

            <div className="bento-preview-widget">
              <div className="search-mock-bar">
                <Search size={18} color="var(--accent-cyan)" />
                <input type="text" value="Search across Gmail, WhatsApp, Outlook, Telegram..." readOnly />
                <span className="tag-pill tag-urgent">4 Apps</span>
              </div>
            </div>
          </div>

          {/* Card 5: Zero-Knowledge Vault */}
          <div className="bento-card">
            <div>
              <div className="bento-icon">
                <ShieldCheck size={24} />
              </div>
              <h3>Zero-Knowledge Privacy</h3>
              <p>Your data stays encrypted with AES-256 encryption. We never train public models on your personal emails or chats.</p>
            </div>

            <div className="bento-preview-widget" style={{ textAlign: 'center', color: 'var(--accent-emerald)', fontWeight: 700, fontSize: '0.85rem' }}>
              🔒 100% On-Device Vector Encryption
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
