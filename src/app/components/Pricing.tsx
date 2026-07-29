'use client';

import { useState, ChangeEvent } from 'react';
import BillingToggle from './pricing/BillingToggle';
import PriceCard from './pricing/PriceCard';

interface PricingProps {
  onToast?: (msg: string) => void;
}

export default function Pricing({ onToast }: PricingProps) {
  const [annual, setAnnual] = useState<boolean>(false);

  const handleToggle = (e: ChangeEvent<HTMLInputElement>) => {
    const isAnnual = e.target.checked;
    setAnnual(isAnnual);
    if (onToast && isAnnual) {
      onToast('20% Annual Discount applied!');
    }
  };

  const periodText = annual ? '/month (billed annually)' : '/month';

  return (
    <section className="pricing-section" id="pricing">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">TRANSPARENT PRICING</div>
          <h2>Plans Built for Productivity Professionals</h2>
          <p>Try free for 14 days. No credit card required.</p>
        </div>

        <BillingToggle isAnnual={annual} onToggle={handleToggle} />

        <div className="pricing-grid">
          <PriceCard 
            title="Starter Assistant"
            description="Perfect for individuals starting out with smart inbox triage."
            price="$0"
            billingPeriod="/forever"
            features={[
              'Connect up to 2 Channels (Gmail & Telegram)',
              '50 AI Summaries per month',
              'Standard Calendar Reminders'
            ]}
            ctaText="Get Started Free"
            ctaClass="btn-glass"
          />

          <PriceCard 
            title="Pro Assistant"
            description="For power users, founders, & executives managing multiple channels."
            price={annual ? '$19' : '$24'}
            billingPeriod={periodText}
            features={[
              'All 4 Channels (Gmail, WhatsApp, Outlook, Telegram)',
              'Unlimited AI Thread Summaries',
              'Cross-App Unified Search Engine',
              '1-Click Tone-Matching Auto-Drafting'
            ]}
            isFeatured={true}
            ctaText="Start 14-Day Free Trial"
            ctaClass="btn-primary"
          />

          <PriceCard 
            title="Enterprise Team"
            description="Custom security, dedicated LLM deployment, and team inbox routing."
            price={annual ? '$49' : '$59'}
            billingPeriod={periodText}
            features={[
              'Everything in Pro Plan',
              'Dedicated Private Vector DB Instance',
              '99.9% SLA & 24/7 Dedicated Support'
            ]}
            ctaText="Contact Sales"
            ctaClass="btn-glass"
          />
        </div>
      </div>
    </section>
  );
}
