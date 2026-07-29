'use client';

export default function HowItWorks() {
  return (
    <section className="how-it-works" id="how-it-works">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">SIMPLE 3-STEP SETUP</div>
          <h2>How OmniMind AI Works</h2>
          <p>Get up and running in under 2 minutes with zero complex installation.</p>
        </div>

        <div className="steps-grid">
          <div className="step-card">
            <div className="step-num">1</div>
            <h3>Connect Your Accounts</h3>
            <p>Authorize Gmail, WhatsApp, Outlook, and Telegram via official secure OAuth & Bot API protocols with one click.</p>
          </div>

          <div className="step-card">
            <div className="step-num">2</div>
            <h3>Customize AI Rules</h3>
            <p>Set your summary preferences, priority alert rules, and calendar sync parameters tailored to your schedule.</p>
          </div>

          <div className="step-card">
            <div className="step-num">3</div>
            <h3>Enjoy Stress-Free Focus</h3>
            <p>Receive clean daily digests, automated reminders, and instant 1-click draft replies right when you need them.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
