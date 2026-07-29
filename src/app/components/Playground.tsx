'use client';

import { useState } from 'react';
import ScenarioButton from './playground/ScenarioButton';
import OutputTerminal, { ScenarioData } from './playground/OutputTerminal';

const scenarios: Record<string, ScenarioData & { title: string; desc: string }> = {
  client: {
    title: "Client Urgent Delay",
    platform: "Gmail",
    desc: "Re-scheduling API Payment Gateway demo call",
    rawMessage: "From: Client (Mark @ TechCorp)\n'Hey Rishabh, we hit a roadblock with the API payment gateway deployment. Can we postpone the demo to Thursday 2:00 PM EST? Also please confirm if the refund endpoint is tested.'",
    summary: "Mark requested postponing the API payment gateway demo to Thursday at 2:00 PM EST due to deployment blockers and asked for refund endpoint test confirmation.",
    reminder: "Payment Gateway Demo with Mark (TechCorp) - Thursday @ 2:00 PM EST",
    urgency: "HIGH PRIORITY",
    urgencyClass: "tag-urgent",
    reply: "Hi Mark, no problem at all! I've rescheduled the demo for Thursday 2:00 PM EST. The refund endpoint is fully tested and green."
  },
  whatsapp_plan: {
    title: "Hackathon Planning",
    platform: "WhatsApp",
    desc: "Group chat meetup & slide deck preparation",
    rawMessage: "WhatsApp Group: Weekend Product Hackathon\n'Hey team, let's meet at Hubba Workspace tomorrow at 10 AM. Don't forget to bring your updated API keys and pitch slides.'",
    summary: "Hackathon team meetup scheduled for tomorrow at 10 AM at Hubba Workspace. Attendees must bring updated API keys and pitch decks.",
    reminder: "Hackathon Meetup @ Hubba Workspace - Tomorrow @ 10:00 AM",
    urgency: "CALENDAR EVENT",
    urgencyClass: "tag-calendar",
    reply: "Got it! See everyone tomorrow at 10 AM at Hubba Workspace with pitch slides ready."
  },
  flight: {
    title: "Flight Booking",
    platform: "Outlook",
    desc: "British Airways ticket & departure alerts",
    rawMessage: "From: Outlook Confirmations\n'Flight Booking Confirmed: Flight BA-204 to London Heathrow departing Sun July 30 at 08:45 AM. Terminal 5. Check-in opens 24h prior.'",
    summary: "Flight BA-204 confirmed to London Heathrow (LHR) on Sun July 30, 08:45 AM from Terminal 5. Online check-in opens 24h prior.",
    reminder: "Flight BA-204 to London (LHR) - Sun Jul 30 @ 08:45 AM (Check-in Sat 08:45 AM)",
    urgency: "TRAVEL ALERT",
    urgencyClass: "tag-done",
    reply: "Add to Calendar & Set Alarm 3 hours prior to departure."
  },
  crypto_telegram: {
    title: "DeepMind AI AMA",
    platform: "Telegram",
    desc: "Community Q&A on stateful AI agents",
    rawMessage: "Telegram Channel: AI Developers Alpha\n'Reminder: AMA session with DeepMind researchers today at 6:00 PM UTC regarding stateful AI agents. Submit questions in thread.'",
    summary: "DeepMind researchers hosting AMA session on stateful AI agents today at 6:00 PM UTC with community Q&A thread.",
    reminder: "DeepMind Stateful AI Agents AMA - Today @ 6:00 PM UTC",
    urgency: "COMMUNITY EVENT",
    urgencyClass: "tag-calendar",
    reply: "Set reminder 15 minutes before AMA starts."
  }
};

interface PlaygroundProps {
  onToast?: (msg: string) => void;
}

export default function Playground({ onToast }: PlaygroundProps) {
  const [activeKey, setActiveKey] = useState<string>('client');
  const data = scenarios[activeKey];

  const handleCopyReply = () => {
    navigator.clipboard.writeText(data.reply);
    if (onToast) onToast('AI Draft reply copied!');
  };

  const handleAddCalendar = () => {
    if (onToast) onToast('Added to Google & Outlook Calendar!');
  };

  return (
    <section className="playground-section" id="demo">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">LIVE INTERACTIVE PLAYGROUND</div>
          <h2>Test the AI Assistant Right Now</h2>
          <p>Choose a real-world scenario below to see how OmniMind AI parses raw communications into instant summaries & scheduled reminders.</p>
        </div>

        <div className="playground-grid">
          {/* Scenario Selector Sidebar */}
          <div className="scenario-list">
            {Object.keys(scenarios).map(key => {
              const sc = scenarios[key];
              return (
                <ScenarioButton 
                  key={key}
                  title={sc.title}
                  platform={sc.platform}
                  desc={sc.desc}
                  urgencyClass={sc.urgencyClass}
                  isActive={activeKey === key}
                  onClick={() => setActiveKey(key)}
                />
              );
            })}
          </div>

          {/* Playground Output Terminal */}
          <OutputTerminal 
            data={data}
            onCopyReply={handleCopyReply}
            onAddCalendar={handleAddCalendar}
          />
        </div>
      </div>
    </section>
  );
}
