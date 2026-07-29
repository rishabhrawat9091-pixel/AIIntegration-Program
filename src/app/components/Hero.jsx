'use client';

import { ArrowRight, Play } from 'lucide-react';
import HeroPill from './hero/HeroPill';
import PlatformChips from './hero/PlatformChips';

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <HeroPill label="Next-Gen Agentic Intelligence • Gmail • WhatsApp • Outlook • Telegram" />

        <h1 className="hero-title">
          One AI Assistant for All Your <span className="gradient-text">Emails & Messaging.</span>
        </h1>

        <p className="hero-subtitle">
          Connect Gmail, WhatsApp, Outlook, and Telegram. Let your AI agent automatically summarize long threads, extract urgent action items, and auto-schedule reminders in seconds.
        </p>

        <div className="hero-cta-group">
          <a href="#demo" className="btn btn-primary">
            <span>Start Free 14-Day Trial</span>
            <ArrowRight size={18} />
          </a>
          <a href="#demo" className="btn btn-glass">
            <Play size={16} />
            <span>Watch Live AI Simulator</span>
          </a>
        </div>

        <PlatformChips />
      </div>
    </section>
  );
}
