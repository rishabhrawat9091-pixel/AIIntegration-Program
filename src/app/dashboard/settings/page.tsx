'use client';

import { useState, useEffect } from 'react';
import { User, Key, Bell, Shield, Check, Copy } from 'lucide-react';
import { insforge } from '@/lib/insforge';

export default function SettingsPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [apiKey, setApiKey] = useState('ik_f4a74b103908d99cea8a0fd8b1ebbcf5');
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    async function loadProfile() {
      const { data: userData } = await insforge.auth.getCurrentUser();
      if (userData) {
        setName((userData as any).name || (userData as any).user_metadata?.name || '');
        setEmail(userData.email || '');
      }
    }
    loadProfile();
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const copyApiKey = () => {
    navigator.clipboard.writeText(apiKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="settings-page">
      <div className="page-header">
        <h2 className="page-title">Workspace Settings</h2>
        <p className="page-subtitle">Manage your account profile, InsForge backend keys, and preferences.</p>
      </div>

      <div className="settings-sections">
        {/* Profile Settings */}
        <div className="settings-card">
          <div className="card-header-icon">
            <User size={18} />
            <h3 className="card-title">Profile Information</h3>
          </div>

          <form onSubmit={handleSave} className="settings-form">
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="form-input"
                placeholder="Your Name"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                value={email}
                disabled
                className="form-input disabled"
              />
              <span className="field-hint">Email is managed by InsForge Auth.</span>
            </div>

            <button type="submit" className="btn btn-primary btn-sm save-btn">
              {saved ? <><Check size={16} /> Saved!</> : 'Save Changes'}
            </button>
          </form>
        </div>

        {/* Backend & API Keys */}
        <div className="settings-card">
          <div className="card-header-icon">
            <Key size={18} />
            <h3 className="card-title">InsForge Backend Credentials</h3>
          </div>

          <div className="credentials-info">
            <div className="form-group">
              <label className="form-label">InsForge Project URL</label>
              <input
                type="text"
                readOnly
                value="https://a69hzy4s.us-east.insforge.app"
                className="form-input read-only"
              />
            </div>

            <div className="form-group">
              <label className="form-label">InsForge Anon API Key</label>
              <div className="key-input-wrap">
                <input
                  type="password"
                  readOnly
                  value={apiKey}
                  className="form-input read-only key-input"
                />
                <button
                  type="button"
                  onClick={copyApiKey}
                  className="copy-btn"
                  title="Copy Key"
                >
                  {copied ? <Check size={16} style={{ color: '#34d399' }} /> : <Copy size={16} />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Security & Notifications */}
        <div className="settings-card">
          <div className="card-header-icon">
            <Shield size={18} />
            <h3 className="card-title">Security & Preferences</h3>
          </div>

          <div className="toggle-list">
            <div className="toggle-row">
              <div>
                <span className="toggle-label">Email Action Summaries</span>
                <span className="toggle-sub">Receive daily summaries of processed emails & tasks.</span>
              </div>
              <input type="checkbox" defaultChecked className="checkbox-input" />
            </div>

            <div className="toggle-row">
              <div>
                <span className="toggle-label">Security Alerts</span>
                <span className="toggle-sub">Notify on new login attempts from unrecognized devices.</span>
              </div>
              <input type="checkbox" defaultChecked className="checkbox-input" />
            </div>
          </div>
        </div>
      </div>

      <style>{settingsStyles}</style>
    </div>
  );
}

const settingsStyles = `
.settings-page {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.page-header {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.page-title {
  font-size: 1.4rem;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.page-subtitle {
  font-size: 0.88rem;
  color: var(--text-secondary);
}

.settings-sections {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.settings-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: 28px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.card-header-icon {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--accent-cyan);
}

.card-title {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--text-primary);
}

.settings-form, .credentials-info, .toggle-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-label {
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--text-secondary);
}

.form-input {
  padding: 11px 14px;
  background: var(--bg-glass);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  color: var(--text-primary);
  font-size: 0.9rem;
  outline: none;
  font-family: var(--font-main);
}

.form-input.disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.form-input.read-only {
  background: rgba(255, 255, 255, 0.02);
}

.field-hint {
  font-size: 0.78rem;
  color: var(--text-muted);
}

.key-input-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.key-input {
  width: 100%;
  padding-right: 42px;
}

.copy-btn {
  position: absolute;
  right: 10px;
  background: none;
  border: none;
  color: var(--text-secondary);
  cursor: pointer;
  padding: 4px;
}

.save-btn {
  align-self: flex-start;
  margin-top: 4px;
}

.toggle-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--border-color);
}

.toggle-row:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.toggle-label {
  font-size: 0.9rem;
  font-weight: 600;
  display: block;
}

.toggle-sub {
  font-size: 0.8rem;
  color: var(--text-secondary);
}

.checkbox-input {
  width: 18px;
  height: 18px;
  accent-color: var(--accent-cyan);
  cursor: pointer;
}
`;
