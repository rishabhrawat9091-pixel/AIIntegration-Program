'use client';

interface HeroPillProps {
  label: string;
}

export default function HeroPill({ label }: HeroPillProps) {
  return (
    <div className="hero-pill">
      <span className="dot"></span>
      <span>{label}</span>
    </div>
  );
}
