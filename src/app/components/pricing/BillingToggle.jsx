'use client';

export default function BillingToggle({ isAnnual, onToggle }) {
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
