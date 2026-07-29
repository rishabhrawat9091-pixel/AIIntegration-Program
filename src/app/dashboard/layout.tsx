'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { Layers, LogOut, User, Zap, BarChart2, MessageSquare, Settings, Menu, X, Sun, Moon } from 'lucide-react';

import { insforge } from '@/lib/insforge';

interface UserProfile {
  id: string | number;
  name: string;
  email: string;
  role: string;
  created_at: string;
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState<string>('dark');

  // Sync theme with localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('omnimind-theme') || 'dark';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('omnimind-theme', nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
  };

  useEffect(() => {
    async function checkAuth() {
      try {
        const { data: userData, error } = await insforge.auth.getCurrentUser();
        if (error || !userData) {
          router.push('/signin');
        } else {
          setUser({
            id: (userData as any).id || '1',
            name: (userData as any).name || (userData as any).user_metadata?.name || userData.email?.split('@')[0] || 'User',
            email: userData.email || '',
            role: (userData as any).role || 'user',
            created_at: (userData as any).created_at || new Date().toISOString(),
          });
        }
      } catch {
        router.push('/signin');
      } finally {
        setLoading(false);
      }
    }
    checkAuth();
  }, [router]);

  const handleLogout = async () => {
    await insforge.auth.signOut();
    router.push('/signin');
  };

  const navItems = [
    { icon: <BarChart2 size={18} />, label: 'Overview', href: '/dashboard' },
    { icon: <Zap size={18} />, label: 'Automations', href: '/dashboard/automations' },
    { icon: <MessageSquare size={18} />, label: 'Messages', href: '/dashboard/messages' },
    { icon: <Settings size={18} />, label: 'Settings', href: '/dashboard/settings' },
  ];

  if (loading) {
    return (
      <div className="dash-loading">
        <div className="dash-spinner" />
      </div>
    );
  }

  return (
    <div className="dash-layout">
      {/* Mobile Header */}
      <header className="dash-mobile-header">
        <Link href="/" className="dash-brand">
          <div className="brand-icon-wrapper"><Layers size={18} /></div>
          <span>OmniMind <span className="gradient-text">AI</span></span>
        </Link>

        <div className="dash-header-actions">
          <button
            className="theme-toggle-btn"
            onClick={toggleTheme}
            title="Toggle Light/Dark Mode"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            className="dash-menu-toggle"
            onClick={() => setMobileMenuOpen(prev => !prev)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="dash-mobile-drawer">
          <nav className="dash-mobile-nav">
            {navItems.map(item => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`dash-nav-item ${isActive ? 'active' : ''}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <button className="dash-logout" onClick={handleLogout}>
            <LogOut size={16} />
            <span>Sign out</span>
          </button>
        </div>
      )}

      <div className="dash-body">
        {/* Desktop Sidebar */}
        <aside className="dash-sidebar">
          <Link href="/" className="dash-brand dash-desktop-brand">
            <div className="brand-icon-wrapper"><Layers size={18} /></div>
            <span>OmniMind <span className="gradient-text">AI</span></span>
          </Link>

          <nav className="dash-nav">
            {navItems.map(item => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`dash-nav-item ${isActive ? 'active' : ''}`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="dash-sidebar-footer">
            <button
              className="dash-sidebar-theme"
              onClick={toggleTheme}
              title="Toggle Light/Dark Mode"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
            </button>

            <button className="dash-logout" onClick={handleLogout}>
              <LogOut size={16} />
              <span>Sign out</span>
            </button>
          </div>
        </aside>

        {/* Main Content Area — Centered with Gaps */}
        <div className="dash-main-wrapper">
          <main className="dash-content">
            <div className="dash-topbar">
              <div>
                <h1 className="dash-welcome">
                  Welcome back, <span className="gradient-text">{user?.name?.split(' ')[0]}</span> 👋
                </h1>
                <p className="dash-welcome-sub">Manage your OmniMind AI workspace and integrations.</p>
              </div>

              <div className="dash-topbar-right">
                <button
                  className="theme-toggle-btn dash-desktop-theme"
                  onClick={toggleTheme}
                  title="Toggle Light/Dark Mode"
                >
                  {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                </button>

                <div className="dash-avatar" title={user?.name || user?.email}>
                  <User size={20} />
                </div>
              </div>
            </div>

            {children}
          </main>
        </div>
      </div>

      <style>{layoutStyles}</style>
    </div>
  );
}

const layoutStyles = `
.dash-loading {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-primary);
}
.dash-spinner {
  width: 36px; height: 36px;
  border: 3px solid var(--border-color);
  border-top-color: var(--accent-cyan);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }

.dash-layout {
  min-height: 100vh;
  background: var(--bg-primary);
  color: var(--text-primary);
}

.dash-mobile-header {
  display: none;
  align-items: center;
  justify-content: space-between;
  padding: 14px 18px;
  background: var(--bg-card);
  border-bottom: 1px solid var(--border-color);
  position: sticky;
  top: 0;
  z-index: 40;
  backdrop-filter: blur(16px);
}

.dash-header-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.dash-menu-toggle {
  background: none;
  border: 1px solid var(--border-color);
  color: var(--text-primary);
  padding: 8px;
  border-radius: var(--radius-md);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.dash-mobile-drawer {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 20px;
  background: var(--bg-card);
  border-bottom: 1px solid var(--border-color);
}

.dash-mobile-nav {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dash-body {
  display: flex;
  min-height: 100vh;
  align-items: stretch;
}

.dash-sidebar {
  width: 250px;
  flex-shrink: 0;
  background: var(--bg-card);
  border-right: 1px solid var(--border-color);
  display: flex;
  flex-direction: column;
  padding: 28px 16px;
  gap: 8px;
  position: fixed;
  top: 0;
  left: 0;
  height: 100vh;
  z-index: 30;
}

.dash-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--text-primary);
  text-decoration: none;
  padding: 0 8px;
}

.dash-desktop-brand {
  margin-bottom: 24px;
}

.dash-nav {
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
}

.dash-nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 14px;
  border-radius: var(--radius-md);
  background: none;
  border: none;
  color: var(--text-secondary);
  font-size: 0.875rem;
  font-weight: 500;
  font-family: var(--font-main);
  text-decoration: none;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
  width: 100%;
}
.dash-nav-item:hover { background: var(--bg-glass); color: var(--text-primary); }
.dash-nav-item.active {
  background: var(--gradient-glow);
  color: var(--accent-cyan);
  font-weight: 600;
  border: 1px solid var(--border-glow);
}

.dash-sidebar-footer {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: auto;
  padding-top: 16px;
  border-top: 1px solid var(--border-color);
}

.dash-sidebar-theme {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 10px 14px;
  border-radius: var(--radius-md);
  background: var(--bg-glass);
  border: 1px solid var(--border-color);
  color: var(--text-primary);
  font-size: 0.85rem;
  font-weight: 500;
  font-family: var(--font-main);
  cursor: pointer;
  transition: background 0.2s;
}
.dash-sidebar-theme:hover {
  background: var(--bg-card-hover);
}

.dash-logout {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 14px;
  border-radius: var(--radius-md);
  background: none;
  border: none;
  color: var(--text-muted);
  font-size: 0.875rem;
  font-family: var(--font-main);
  cursor: pointer;
  transition: color 0.2s, background 0.2s;
  width: 100%;
  text-align: left;
}
.dash-logout:hover { color: #fb7185; background: rgba(251,113,133,0.08); }

.dash-main-wrapper {
  margin-left: 250px;
  flex: 1;
  width: calc(100% - 250px);
  display: flex;
  justify-content: center;
  padding: 40px 48px;
  min-height: 100vh;
}

.dash-content {
  width: 100%;
  max-width: 1000px;
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.dash-topbar {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}
.dash-topbar-right {
  display: flex;
  align-items: center;
  gap: 12px;
}
.dash-welcome {
  font-size: 1.75rem;
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.2;
}
.dash-welcome-sub {
  color: var(--text-secondary);
  font-size: 0.9rem;
  margin-top: 6px;
}
.dash-avatar {
  width: 44px; height: 44px;
  border-radius: 50%;
  background: var(--gradient-glow);
  border: 1px solid var(--border-glow);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--accent-cyan);
  flex-shrink: 0;
}

.theme-toggle-btn {
  width: 40px; height: 40px;
  border-radius: 50%;
  background: var(--bg-glass);
  border: 1px solid var(--border-color);
  color: var(--text-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.theme-toggle-btn:hover {
  background: var(--bg-card-hover);
  border-color: var(--border-glow);
}

@media (max-width: 768px) {
  .dash-mobile-header { display: flex; }
  .dash-sidebar { display: none; }
  .dash-body { flex-direction: column; }
  .dash-main-wrapper { margin-left: 0; width: 100%; padding: 24px 16px; min-height: auto; }
  .dash-content { gap: 20px; }
  .dash-desktop-theme { display: none; }
  .dash-welcome { font-size: 1.4rem; }
}
`;
