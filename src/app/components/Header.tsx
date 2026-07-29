'use client';

import { useState, useEffect } from 'react';
import { Layers, Sun, Moon } from 'lucide-react';

interface HeaderProps {
  onToast?: (msg: string) => void;
}

export default function Header({ onToast }: HeaderProps) {
  const [theme, setTheme] = useState<string>('dark');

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
    if (onToast) onToast(`Switched to ${nextTheme.toUpperCase()} mode`);
  };

  return (
    <header className="navbar">
      <div className="container nav-container">
        <a href="#" className="brand-logo">
          <div className="brand-icon-wrapper">
            <Layers size={22} />
          </div>
          <span>OmniMind <span className="gradient-text">AI</span></span>
        </a>

        <ul className="nav-links">
          <li><a href="#features">Features</a></li>
          <li><a href="#integrations">Integrations</a></li>
          <li><a href="#demo">Live Playground</a></li>
          <li><a href="#how-it-works">How It Works</a></li>
          <li><a href="#pricing">Pricing</a></li>
        </ul>

        <div className="nav-actions">
          <button 
            className="theme-toggle-btn" 
            onClick={toggleTheme} 
            title="Toggle Light/Dark Mode"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a href="#integrations" className="btn btn-glass btn-sm">Connect Apps</a>
          <a href="/signin" className="btn btn-glass btn-sm">Sign In</a>
          <a href="/signup" className="btn btn-primary btn-sm">
            <span>Get Started Free</span>
          </a>
        </div>
      </div>
    </header>
  );
}
