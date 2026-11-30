import React, { useState } from 'react';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';

interface AuthScreenProps {
  onLogin: (user: { name: string; email: string }) => void;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({ onLogin }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('Ananya Sharma');
  const [email, setEmail] = useState('ananya.sharma@lumina.app');
  const [password, setPassword] = useState('••••••••••••');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Please enter your email and password.');
      return;
    }
    if (isRegister && !name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    setError('');
    const displayName = isRegister
      ? name.trim()
      : email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    onLogin({ name: displayName || 'Ananya', email: email.trim() });
  };

  return (
    <div
      className="screen-body"
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 32,
        paddingBottom: 28,
      }}
    >
      <div
        style={{
          width: 82,
          height: 82,
          borderRadius: 28,
          background: 'var(--brand-soft)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <ShieldCheck size={42} color="var(--brand-primary)" />
      </div>

      <div style={{ textAlign: 'center', maxWidth: 310 }}>
        <h1 style={{ fontSize: 30, fontWeight: 800, letterSpacing: '-0.02em' }}>Lumina</h1>
        <p style={{ marginTop: 8, fontSize: 14, lineHeight: 1.5, color: 'var(--text-secondary)' }}>
          Navigate with confidence. Safety-first routing, verified 24/7 Safe Havens, and one-tap SOS.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 13, marginTop: 10 }}
      >
        {isRegister && (
          <div>
            <label className="field-label" htmlFor="auth-name">
              Full Name
            </label>
            <input
              id="auth-name"
              className="text-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ananya Sharma"
            />
          </div>
        )}

        <div>
          <label className="field-label" htmlFor="auth-email">
            Email Address
          </label>
          <input
            id="auth-email"
            type="email"
            className="text-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ananya.sharma@lumina.app"
          />
        </div>

        <div>
          <label className="field-label" htmlFor="auth-pass">
            Password
          </label>
          <input
            id="auth-pass"
            type="password"
            className="text-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
          />
        </div>

        {error && (
          <div className="pill pill-danger" style={{ justifyContent: 'center', padding: '8px 12px' }}>
            {error}
          </div>
        )}

        <button type="submit" className="btn-primary" style={{ marginTop: 4 }}>
          {isRegister ? 'Create Account' : 'Sign In'}
        </button>

        <button
          type="button"
          className="btn-soft"
          onClick={() => onLogin({ name: 'Ananya', email: 'ananya.sharma@lumina.app' })}
        >
          Continue in Interactive Demo Mode
        </button>
      </form>

      <button
        type="button"
        onClick={() => setIsRegister((v) => !v)}
        style={{ fontSize: 13, fontWeight: 600, color: 'var(--brand-primary)', marginTop: 2 }}
      >
        {isRegister ? 'Already have an account? Sign In' : "Don't have an account? Create Account"}
      </button>

      <div className="pill pill-safe" style={{ padding: '9px 14px', borderRadius: 12, marginTop: 4 }}>
        <CheckCircle2 size={15} />
        <span>Privacy-first · Encrypted live location sharing</span>
      </div>
    </div>
  );
};
