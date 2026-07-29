'use client';

import { CheckCircle2 } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export default function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div className="toast-notification">
      <CheckCircle2 size={20} color="var(--accent-cyan)" />
      <span>{message}</span>
    </div>
  );
}
