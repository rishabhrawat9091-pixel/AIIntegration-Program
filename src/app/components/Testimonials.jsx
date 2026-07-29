'use client';

export default function Testimonials() {
  return (
    <section className="testimonials-section">
      <div className="container">
        <div className="stats-bar">
          <div className="stat-item">
            <h4 className="gradient-text">50M+</h4>
            <p>Messages Summarized</p>
          </div>
          <div className="stat-item">
            <h4 className="gradient-text">14.5 hrs</h4>
            <p>Average Weekly Time Saved</p>
          </div>
          <div className="stat-item">
            <h4 className="gradient-text">4.9 / 5.0</h4>
            <p>Rating Across 10,000+ Users</p>
          </div>
        </div>

        <div className="testimonials-grid">
          <div className="testimonial-card">
            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
              "OmniMind AI connects my WhatsApp client groups directly with my Gmail. I save over 2 hours every morning just by reading its daily AI summary!"
            </p>
            <div className="user-profile">
              <div className="banner-avatar" style={{ background: 'var(--accent-cyan)' }}>DA</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>David Miller</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Founder & CEO @ TechFlow</div>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
              "The natural language reminder generator is incredible. It extracts meeting requests from Outlook emails and creates calendar events automatically."
            </p>
            <div className="user-profile">
              <div className="banner-avatar" style={{ background: 'var(--accent-purple)' }}>ER</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Elena Rostova</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>VP of Engineering @ Nexus Labs</div>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
              "Managing 15 active Telegram developer groups was impossible before OmniMind. Now I get key action items distilled into my unified dashboard."
            </p>
            <div className="user-profile">
              <div className="banner-avatar" style={{ background: 'var(--accent-emerald)' }}>SK</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Siddharth Kapoor</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Lead Product Architect</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
