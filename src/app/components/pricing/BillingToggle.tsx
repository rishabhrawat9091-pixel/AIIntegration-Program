'use client';

import { ChangeEvent } from 'react';

interface BillingToggleProps {
  isAnnual: boolean;
  onToggle: (e: ChangeEvent<HTMLInputElement>) => void;
}

export default function BillingToggle({ isAnnual, onToggle }: BillingToggleProps) {
  return (
    <div className="billing-toggle-wrapper">
      <span>Monthly Billing</span>
      <label className="toggle-switch">
        <input type="checkbox" checked={isAnnual} onChange={onToggle} />
        <span className="slider"></span>
      </label>
      <span>Annual Billing</span>
      <span className="discount-badge">SAVE 20%</span>
    </div>
  );
}
