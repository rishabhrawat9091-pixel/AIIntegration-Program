'use client';

import { Check } from 'lucide-react';

interface PriceCardProps {
  title: string;
  description: string;
  price: string;
  billingPeriod: string;
  features: string[];
  isFeatured?: boolean;
  ctaText: string;
  ctaClass?: string;
}

export default function PriceCard({ 
  title, 
  description, 
  price, 
  billingPeriod, 
  features, 
  isFeatured, 
  ctaText, 
  ctaClass 
}: PriceCardProps) {
  return (
    <div className={`price-card ${isFeatured ? 'featured' : ''}`}>
      {isFeatured && <div className="popular-badge">MOST POPULAR</div>}
      <h3>{title}</h3>
      <p>{description}</p>

      <div className="price-amount">
        {price} <span className="billing-period">{billingPeriod}</span>
      </div>

      <ul className="feature-list">
        {features.map((feat, idx) => (
          <li key={idx}>
            <Check size={18} />
            <span>{feat}</span>
          </li>
        ))}
      </ul>

      <a href="#demo" className={`btn ${ctaClass || 'btn-glass'}`} style={{ marginTop: 'auto' }}>
        {ctaText}
      </a>
    </div>
  );
}
