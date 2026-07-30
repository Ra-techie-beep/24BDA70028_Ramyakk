import React, { useState } from 'react';
import { Sparkles, LogIn, Eye, EyeOff, AlertCircle, Fingerprint } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function LoginPage({ onGoToSignup }) {
  const { login } = useAuth();
  const [form, setForm] = useState({ uid: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.uid.trim() || !form.password.trim()) {
      setError('Please fill in all fields.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const result = login({ uid: form.uid.trim(), password: form.password });
      if (!result.success) setError(result.error);
      setLoading(false);
    }, 600);
  };

  return (
    <div className="auth-page">
      {/* Animated background orbs */}
      <div className="auth-orb auth-orb-1" />
      <div className="auth-orb auth-orb-2" />
      <div className="auth-orb auth-orb-3" />

      <div className="auth-card">
        {/* Brand */}
        <div className="auth-brand">
          <div className="brand-icon">
            <Sparkles size={20} />
          </div>
          <span className="auth-brand-name">SocialComposer</span>
          <span className="auth-badge">V2.0</span>
        </div>

        <div className="auth-heading">
          <h1>Welcome back</h1>
          <p>Sign in to your composer dashboard</p>
        </div>

        {/* Identity hint */}
        <div className="auth-identity-hint">
          <Fingerprint size={14} style={{ color: 'var(--accent-primary)' }} />
          <span>Default UID: <code>24bda70028n</code> (Ramyak Singla)</span>
        </div>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className="auth-field">
            <label htmlFor="login-uid">User ID (UID)</label>
            <input
              id="login-uid"
              name="uid"
              type="text"
              placeholder="e.g. 24bda70028n"
              value={form.uid}
              onChange={handleChange}
              autoComplete="username"
              spellCheck={false}
            />
          </div>

          <div className="auth-field">
            <label htmlFor="login-password">Password</label>
            <div className="pw-wrapper">
              <input
                id="login-password"
                name="password"
                type={showPw ? 'text' : 'password'}
                placeholder="Your password"
                value={form.password}
                onChange={handleChange}
                autoComplete="current-password"
              />
              <button
                type="button"
                className="pw-toggle"
                onClick={() => setShowPw((v) => !v)}
                tabIndex={-1}
              >
                {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {error && (
            <div className="auth-error">
              <AlertCircle size={15} />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            className="btn btn-primary auth-submit"
            disabled={loading}
          >
            {loading ? (
              <span className="auth-spinner" />
            ) : (
              <>
                <LogIn size={16} />
                Sign In
              </>
            )}
          </button>
        </form>

        <p className="auth-switch">
          Don't have an account?{' '}
          <button type="button" onClick={onGoToSignup} className="auth-link">
            Create one
          </button>
        </p>
      </div>
    </div>
  );
}
