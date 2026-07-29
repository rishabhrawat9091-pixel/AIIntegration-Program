'use client';

import { useState, FormEvent } from 'react';
import { Layers } from 'lucide-react';

interface FooterProps {
  onToast?: (msg: string) => void;
}

export default function Footer({ onToast }: FooterProps) {
  const [email, setEmail] = useState<string>('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (email) {
      if (onToast) onToast(`Subscribed ${email} to release updates!`);
      setEmail('');
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#" className="brand-logo">
              <div className="brand-icon-wrapper">
                <Layers size={22} />
              </div>
              <span>OmniMind <span className="gradient-text">AI</span></span>
            </a>
            <p>The unified AI Personal Assistant for Gmail, WhatsApp, Outlook, and Telegram. Auto-summaries, smart action items & seamless reminders.</p>
            <div className="status-badge">
              <span className="status-dot"></span> All Systems Operational
            </div>
          </div>

          <div className="footer-column">
            <h4>Product</h4>
            <ul className="footer-links">
              <li><a href="#features">Thread Summarizer</a></li>
              <li><a href="#features">Reminder Engine</a></li>
              <li><a href="#features">Unified Search</a></li>
              <li><a href="#features">Auto Drafting</a></li>
              <li><a href="#pricing">Pricing Plans</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Integrations</h4>
            <ul className="footer-links">
              <li><a href="#integrations">Gmail OAuth Sync</a></li>
              <li><a href="#integrations">WhatsApp Business API</a></li>
              <li><a href="#integrations">Microsoft Outlook</a></li>
              <li><a href="#integrations">Telegram Bot API</a></li>
              <li><a href="#integrations">Google Calendar</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Company</h4>
            <ul className="footer-links">
              <li><a href="#">About Us</a></li>
              <li><a href="#">Security Vault</a></li>
              <li><a href="#">Privacy Commitment</a></li>
              <li><a href="#">Documentation</a></li>
              <li><a href="#">Contact Support</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Stay Updated</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>
              Get the latest AI agent features & release notes sent to your inbox.
            </p>
            <form className="newsletter-form" onSubmit={handleSubmit}>
              <div className="newsletter-input-group">
                <input 
                  type="email" 
                  placeholder="Enter your work email" 
                  required 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button type="submit" className="btn btn-primary btn-sm">Subscribe</button>
              </div>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <div>© 2026 OmniMind AI Inc. All rights reserved. Powered by Agentic Intelligence.</div>
          <div className="footer-legal-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Security Audit</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
