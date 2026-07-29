'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { insforge } from '../../lib/insforge';
import Link from 'next/link';
import { Layers, Eye, EyeOff, Mail, Lock, User, ArrowRight, Loader2, CheckCircle2 } from 'lucide-react';

const requirements = [
  { label: 'At least 8 characters', test: (p: string) => p.length >= 8 },
  { label: 'Contains a number', test: (p: string) => /\d/.test(p) },
  { label: 'Contains a letter', test: (p: string) => /[a-zA-Z]/.test(p) },
];

export default function SignUpPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleGoogleSignUp = async () => {
    setGoogleLoading(true);
    setError('');
    try {
      const { error: insError } = await insforge.auth.signInWithOAuth({
        provider: 'google',
        redirectTo: `${window.location.origin}/dashboard`,
      });
      if (insError) {
        setError(insError.message || 'Google sign-up failed. Please try again.');
        setGoogleLoading(false);
      }
    } catch (err: any) {
      setError(err?.message || 'Google sign-up failed. Please try again.');
      setGoogleLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const passwordStrength = requirements.filter(r => r.test(form.password)).length;
  const strengthLabel = ['', 'Weak', 'Fair', 'Strong'][passwordStrength] || '';
  const strengthColor = ['', '#fb7185', '#fbbf24', '#34d399'][passwordStrength] || '';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name.trim() || form.name.trim().length < 2) {
      setError('Name must be at least 2 characters.');
      return;
    }
    if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (form.password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    if (form.password !== form.confirm) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const { data, error: insError } = await insforge.auth.signUp({
        email: form.email.toLowerCase(),
        password: form.password,
        name: form.name.trim(),
      });

      if (insError) {
        setError(insError.message || 'Registration failed. Please try again.');
      } else {
        setSuccess(true);
        setTimeout(() => router.push('/dashboard'), 1500);
      }
    } catch (err: any) {
      setError(err?.message || 'Network error. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      {/* Animated background orbs */}
      <div className="auth-bg">
        <div className="auth-orb auth-orb-1" />
        <div className="auth-orb auth-orb-2" />
        <div className="auth-orb auth-orb-3" />
      </div>

      <div className="auth-container">
        {/* Logo */}
        <Link href="/" className="auth-brand">
          <div className="brand-icon-wrapper">
            <Layers size={20} />
          </div>
          <span>OmniMind <span className="gradient-text">AI</span></span>
        </Link>

        <div className="auth-card">
          {/* Header */}
          <div className="auth-card-header">
            <div className="auth-icon-ring signup-icon-ring">
              <User size={22} strokeWidth={1.5} />
            </div>
            <h1 className="auth-title">Create your account</h1>
            <p className="auth-subtitle">Start for free — no credit card needed</p>
          </div>

          {/* Success state */}
          {success && (
            <div className="auth-success">
              <CheckCircle2 size={18} />
              Account created! Redirecting you now…
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="auth-error" role="alert">
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              {error}
            </div>
          )}

          {/* Form */}
          {!success && (
            <>
              {/* Google OAuth button */}
              <button
                className="auth-google-btn"
                type="button"
                id="signup-google"
                onClick={handleGoogleSignUp}
                disabled={googleLoading || loading}
              >
                {googleLoading ? (
                  <Loader2 size={18} className="auth-spinner" />
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                )}
                {googleLoading ? 'Redirecting to Google…' : 'Sign up with Google'}
              </button>

              <div className="auth-divider"><span>or sign up with email</span></div>

              <form onSubmit={handleSubmit} className="auth-form" noValidate>
                {/* Name */}
                <div className="auth-field">
                  <label htmlFor="signup-name" className="auth-label">Full name</label>
                  <div className="auth-input-wrap">
                    <User size={16} className="auth-input-icon" />
                    <input
                      id="signup-name"
                      type="text"
                      name="name"
                      className="auth-input"
                      placeholder="Rishabh Kumar"
                      value={form.name}
                      onChange={handleChange}
                      autoComplete="name"
                      autoFocus
                      disabled={loading}
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="auth-field">
                  <label htmlFor="signup-email" className="auth-label">Email address</label>
                  <div className="auth-input-wrap">
                    <Mail size={16} className="auth-input-icon" />
                    <input
                      id="signup-email"
                      type="email"
                      name="email"
                      className="auth-input"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={handleChange}
                      autoComplete="email"
                      disabled={loading}
                    />
                  </div>
                </div>

                {/* Password */}
                <div className="auth-field">
                  <label htmlFor="signup-password" className="auth-label">Password</label>
                  <div className="auth-input-wrap">
                    <Lock size={16} className="auth-input-icon" />
                    <input
                      id="signup-password"
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      className="auth-input"
                      placeholder="Min. 8 characters"
                      value={form.password}
                      onChange={handleChange}
                      autoComplete="new-password"
                      disabled={loading}
                    />
                    <button
                      type="button"
                      className="auth-eye-btn"
                      onClick={() => setShowPassword(p => !p)}
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>

                  {/* Strength meter */}
                  {form.password.length > 0 && (
                    <div className="auth-strength">
                      <div className="auth-strength-bars">
                        {[1, 2, 3].map(i => (
                          <div
                            key={i}
                            className="auth-strength-bar"
                            style={{
                              background: i <= passwordStrength ? strengthColor : 'var(--border-color)',
                              transition: 'background 0.3s',
                            }}
                          />
                        ))}
                      </div>
                      <span className="auth-strength-label" style={{ color: strengthColor }}>
                        {strengthLabel}
                      </span>
                    </div>
                  )}

                  {/* Requirements */}
                  {form.password.length > 0 && (
                    <ul className="auth-reqs">
                      {requirements.map((r) => (
                        <li key={r.label} className={r.test(form.password) ? 'req-met' : 'req-unmet'}>
                          <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                            {r.test(form.password)
                              ? <polyline points="20 6 9 17 4 12" />
                              : <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>
                            }
                          </svg>
                          {r.label}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Confirm Password */}
                <div className="auth-field">
                  <label htmlFor="signup-confirm" className="auth-label">Confirm password</label>
                  <div className="auth-input-wrap">
                    <Lock size={16} className="auth-input-icon" />
                    <input
                      id="signup-confirm"
                      type={showConfirm ? 'text' : 'password'}
                      name="confirm"
                      className={`auth-input ${form.confirm && form.confirm !== form.password ? 'auth-input-error' : ''}`}
                      placeholder="Repeat your password"
                      value={form.confirm}
                      onChange={handleChange}
                      autoComplete="new-password"
                      disabled={loading}
                    />
                    <button
                      type="button"
                      className="auth-eye-btn"
                      onClick={() => setShowConfirm(p => !p)}
                      aria-label="Toggle confirm password visibility"
                    >
                      {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  {form.confirm && form.confirm !== form.password && (
                    <span className="auth-field-error">Passwords don&apos;t match</span>
                  )}
                </div>

                {/* Submit */}
                <button
                  id="signup-submit"
                  type="submit"
                  className="btn btn-primary auth-submit-btn"
                  disabled={loading}
                >
                  {loading ? (
                    <><Loader2 size={18} className="auth-spinner" /> Creating account…</>
                  ) : (
                    <>Create Account <ArrowRight size={16} /></>
                  )}
                </button>

                <p className="auth-terms">
                  By signing up, you agree to our{' '}
                  <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.
                </p>
              </form>
            </>
          )}

          {/* Footer link */}
          <p className="auth-footer-text">
            Already have an account?{' '}
            <Link href="/signin" className="auth-link">Sign in</Link>
          </p>
        </div>
      </div>

      <style>{authStyles}</style>
    </div>
  );
}

const authStyles = `
.auth-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-primary);
  padding: 24px 16px;
  position: relative;
  overflow: hidden;
}

.auth-bg {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
}

.auth-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.18;
  animation: orbFloat 8s ease-in-out infinite alternate;
}

.auth-orb-1 {
  width: 500px; height: 500px;
  background: radial-gradient(circle, #818cf8, #c084fc);
  top: -15%; right: -10%;
  animation-delay: 0s;
}

.auth-orb-2 {
  width: 400px; height: 400px;
  background: radial-gradient(circle, #34d399, #38bdf8);
  bottom: -10%; left: -5%;
  animation-delay: 2s;
}

.auth-orb-3 {
  width: 280px; height: 280px;
  background: radial-gradient(circle, #fbbf24, #fb7185);
  top: 40%; left: 10%;
  animation-delay: 4s;
}

@keyframes orbFloat {
  from { transform: translate(0, 0) scale(1); }
  to   { transform: translate(-30px, 30px) scale(1.08); }
}

.auth-container {
  width: 100%;
  max-width: 460px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 28px;
  position: relative;
  z-index: 1;
}

.auth-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-primary);
  text-decoration: none;
  letter-spacing: -0.02em;
  transition: opacity 0.2s;
}
.auth-brand:hover { opacity: 0.85; }

.auth-card {
  width: 100%;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-xl);
  padding: 40px 36px;
  backdrop-filter: blur(20px);
  box-shadow: var(--shadow-card), 0 0 0 1px rgba(255,255,255,0.04) inset;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.auth-card-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  text-align: center;
}

.auth-icon-ring {
  width: 56px; height: 56px;
  border-radius: 50%;
  background: var(--gradient-glow);
  border: 1px solid var(--border-glow);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--accent-cyan);
  margin-bottom: 4px;
}

.signup-icon-ring {
  background: linear-gradient(135deg, rgba(129,140,248,0.15), rgba(192,132,252,0.15));
  border-color: rgba(129,140,248,0.3);
  color: var(--accent-purple);
}

.auth-title {
  font-size: 1.6rem;
  font-weight: 800;
  letter-spacing: -0.03em;
  color: var(--text-primary);
  line-height: 1.2;
}

.auth-subtitle {
  font-size: 0.9rem;
  color: var(--text-secondary);
}

.auth-error {
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(251,113,133,0.12);
  border: 1px solid rgba(251,113,133,0.3);
  border-radius: var(--radius-md);
  padding: 12px 14px;
  font-size: 0.875rem;
  color: #fb7185;
  animation: slideDown 0.2s ease;
}

.auth-success {
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(52,211,153,0.12);
  border: 1px solid rgba(52,211,153,0.3);
  border-radius: var(--radius-md);
  padding: 12px 14px;
  font-size: 0.875rem;
  color: #34d399;
  animation: slideDown 0.2s ease;
}

@keyframes slideDown {
  from { opacity: 0; transform: translateY(-8px); }
  to   { opacity: 1; transform: translateY(0); }
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.auth-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.auth-label {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-secondary);
}

.auth-input-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.auth-input-icon {
  position: absolute;
  left: 14px;
  color: var(--text-muted);
  pointer-events: none;
}

.auth-input {
  width: 100%;
  padding: 12px 14px 12px 42px;
  background: var(--bg-glass);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  font-size: 0.92rem;
  font-family: var(--font-main);
  color: var(--text-primary);
  transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
  outline: none;
}
.auth-input::placeholder { color: var(--text-muted); }
.auth-input:focus {
  border-color: var(--accent-purple);
  box-shadow: 0 0 0 3px rgba(129,140,248,0.12);
  background: rgba(255,255,255,0.05);
}
.auth-input:disabled { opacity: 0.55; cursor: not-allowed; }
.auth-input-error {
  border-color: rgba(251,113,133,0.6) !important;
}

.auth-eye-btn {
  position: absolute;
  right: 12px;
  background: none;
  border: none;
  color: var(--text-muted);
  cursor: pointer;
  padding: 4px;
  display: flex;
  align-items: center;
  border-radius: 6px;
  transition: color 0.2s;
}
.auth-eye-btn:hover { color: var(--text-primary); }

.auth-strength {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 4px;
}
.auth-strength-bars {
  display: flex;
  gap: 4px;
  flex: 1;
}
.auth-strength-bar {
  flex: 1;
  height: 3px;
  border-radius: 99px;
}
.auth-strength-label {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  min-width: 36px;
}

.auth-reqs {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 3px;
  margin-top: 4px;
}
.auth-reqs li {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.78rem;
  transition: color 0.2s;
}
.req-met  { color: #34d399; }
.req-unmet { color: var(--text-muted); }

.auth-field-error {
  font-size: 0.78rem;
  color: #fb7185;
}

.auth-submit-btn {
  width: 100%;
  padding: 13px;
  font-size: 0.95rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: var(--radius-md) !important;
  margin-top: 4px;
  transition: opacity 0.2s, transform 0.15s;
  background: linear-gradient(135deg, #818cf8, #c084fc) !important;
}
.auth-submit-btn:hover:not(:disabled) { transform: translateY(-1px); }
.auth-submit-btn:disabled { opacity: 0.6; cursor: not-allowed; }

.auth-spinner { animation: spin 1s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }

.auth-divider {
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--text-muted);
  font-size: 0.8rem;
}
.auth-divider::before,
.auth-divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: var(--border-color);
}

.auth-google-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 12px 16px;
  background: var(--bg-glass);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  color: var(--text-primary);
  font-size: 0.9rem;
  font-weight: 600;
  font-family: var(--font-main);
  cursor: pointer;
  transition: background 0.2s, border-color 0.2s, transform 0.15s, box-shadow 0.2s;
  letter-spacing: 0.01em;
}
.auth-google-btn:hover:not(:disabled) {
  background: var(--bg-card-hover);
  border-color: rgba(66, 133, 244, 0.4);
  box-shadow: 0 0 0 3px rgba(66, 133, 244, 0.08);
  transform: translateY(-1px);
}
.auth-google-btn:disabled { opacity: 0.6; cursor: not-allowed; }

.auth-terms {
  text-align: center;
  font-size: 0.78rem;
  color: var(--text-muted);
  line-height: 1.6;
}
.auth-terms a {
  color: var(--accent-purple);
  text-decoration: none;
}
.auth-terms a:hover { text-decoration: underline; }

.auth-footer-text {
  text-align: center;
  font-size: 0.875rem;
  color: var(--text-secondary);
}
.auth-link {
  color: var(--accent-purple);
  font-weight: 600;
  text-decoration: none;
  transition: opacity 0.2s;
}
.auth-link:hover { opacity: 0.8; text-decoration: underline; }

@media (max-width: 480px) {
  .auth-card { padding: 28px 20px; }
  .auth-title { font-size: 1.35rem; }
}
`;
