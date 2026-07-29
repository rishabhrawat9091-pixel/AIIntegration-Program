'use client';

export default function HeroPill({ label }) {
  return (
    <div className="hero-pill">
      <span className="dot"></span>
      <span>{label}</span>
    </div>
  );
}
