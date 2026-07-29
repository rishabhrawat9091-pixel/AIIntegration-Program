'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Zap, BarChart2, MessageSquare } from 'lucide-react';
import { insforge } from '@/lib/insforge';

interface UserProfile {
  id: string | number;
  name: string;
  email: string;
  role: string;
  created_at: string;
}

export default function DashboardOverviewPage() {
  const [user, setUser] = useState<UserProfile | null>(null);

  useEffect(() => {
    async function loadUser() {
      const { data: userData } = await insforge.auth.getCurrentUser();
      if (userData) {
        setUser({
          id: (userData as any).id || '1',
          name: (userData as any).name || (userData as any).user_metadata?.name || userData.email?.split('@')[0] || 'User',
          email: userData.email || '',
          role: (userData as any).role || 'user',
          created_at: (userData as any).created_at || new Date().toISOString(),
        });
      }
    }
    loadUser();
  }, []);

  return (
    <div className="dash-overview-page">
      {/* Stats cards */}
      <div className="dash-stats">
        {[
          { label: 'Messages Processed', value: '142', icon: <MessageSquare size={20} />, color: '#38bdf8' },
          { label: 'Automations Active', value: '4', icon: <Zap size={20} />, color: '#818cf8' },
          { label: 'Time Saved (hrs)', value: '18.5', icon: <BarChart2 size={20} />, color: '#34d399' },
        ].map(stat => (
          <div key={stat.label} className="dash-stat-card">
            <div className="dash-stat-icon" style={{ color: stat.color, background: `${stat.color}18` }}>
              {stat.icon}
            </div>
            <div className="dash-stat-val">{stat.value}</div>
            <div className="dash-stat-label">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Profile card */}
      <div className="dash-card">
        <h2 className="dash-card-title">Your Profile</h2>
        <div className="dash-profile-grid">
          <div className="dash-profile-row">
            <span className="dash-profile-key">Name</span>
            <span className="dash-profile-val">{user?.name || '—'}</span>
          </div>
          <div className="dash-profile-row">
            <span className="dash-profile-key">Email</span>
            <span className="dash-profile-val dash-email">{user?.email || '—'}</span>
          </div>
          <div className="dash-profile-row">
            <span className="dash-profile-key">Role</span>
            <span className="dash-profile-val">
              <span className="dash-role-badge">{user?.role || 'user'}</span>
            </span>
          </div>
          <div className="dash-profile-row">
            <span className="dash-profile-key">Member since</span>
            <span className="dash-profile-val">
              {user?.created_at ? new Date(user.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : '—'}
            </span>
          </div>
        </div>
      </div>

      {/* CTA Banner */}
      <div className="dash-cta">
        <div className="dash-cta-content">
          <h3 className="dash-cta-title">Connect your AI integrations</h3>
          <p className="dash-cta-sub">Link Gmail, WhatsApp, or Outlook to start automating workflows.</p>
        </div>
        <Link href="/dashboard/automations" className="btn btn-primary btn-sm dash-cta-btn">
          Manage Automations
        </Link>
      </div>

      <style>{overviewStyles}</style>
    </div>
  );
}

const overviewStyles = `
.dash-overview-page {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.dash-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}
.dash-stat-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: border-color 0.2s, transform 0.2s;
}
.dash-stat-card:hover { border-color: var(--border-glow); transform: translateY(-2px); }
.dash-stat-icon {
  width: 40px; height: 40px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
}
.dash-stat-val {
  font-size: 2rem;
  font-weight: 800;
  letter-spacing: -0.04em;
}
.dash-stat-label {
  font-size: 0.82rem;
  color: var(--text-muted);
  font-weight: 500;
}

.dash-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: 28px;
}
.dash-card-title {
  font-size: 1.05rem;
  font-weight: 700;
  margin-bottom: 22px;
}
.dash-profile-grid { display: flex; flex-direction: column; gap: 14px; }
.dash-profile-row {
  display: flex;
  align-items: center;
  gap: 16px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--border-color);
}
.dash-profile-row:last-child { border-bottom: none; padding-bottom: 0; }
.dash-profile-key {
  font-size: 0.85rem;
  color: var(--text-muted);
  width: 120px;
  flex-shrink: 0;
  font-weight: 500;
}
.dash-profile-val {
  font-size: 0.92rem;
  color: var(--text-primary);
  font-weight: 500;
}
.dash-email {
  word-break: break-all;
}
.dash-role-badge {
  display: inline-block;
  background: var(--gradient-glow);
  border: 1px solid var(--border-glow);
  border-radius: 99px;
  padding: 2px 14px;
  font-size: 0.78rem;
  color: var(--accent-cyan);
  text-transform: capitalize;
  font-weight: 600;
}

.dash-cta {
  background: var(--gradient-glow);
  border: 1px solid var(--border-glow);
  border-radius: var(--radius-lg);
  padding: 26px 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}
.dash-cta-title { font-size: 1.05rem; font-weight: 700; margin-bottom: 4px; }
.dash-cta-sub { font-size: 0.875rem; color: var(--text-secondary); }
.dash-cta-btn { flex-shrink: 0; }

@media (max-width: 768px) {
  .dash-stats { grid-template-columns: 1fr; }
  .dash-cta { flex-direction: column; align-items: flex-start; }
  .dash-cta-btn { width: 100%; text-align: center; justify-content: center; }
}

@media (max-width: 480px) {
  .dash-profile-row { flex-direction: column; align-items: flex-start; gap: 4px; }
  .dash-profile-key { width: auto; }
}
`;
