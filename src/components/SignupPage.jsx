import React, { useState } from 'react';
import { Sparkles, UserPlus, Eye, EyeOff, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function SignupPage({ onGoToLogin }) {
  const { signup } = useAuth();
  const [form, setForm] = useState({ name: '', uid: '', email: '', password: '', confirm: '' });
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setError('');
    setSuccess('');
  };

  const validate = () => {
    if (!form.name.trim()) return 'Full name is required.';
    if (!form.uid.trim()) return 'User ID is required.';
    if (!/^[a-zA-Z0-9_-]{4,20}$/.test(form.uid.trim()))
      return 'UID must be 4–20 alphanumeric characters (_, - allowed).';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
      return 'Enter a valid email address.';
    if (form.password.length < 6) return 'Password must be at least 6 characters.';
    if (form.password !== form.confirm) return 'Passwords do not match.';
    return null;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validate();
    if (err) { setError(err); return; }
    setLoading(true);
    setTimeout(() => {
      const result = signup({
        name: form.name.trim(),
        uid: form.uid.trim(),
        email: form.email.trim().toLowerCase(),
        password: form.password,
      });
      if (result.success) {
        setSuccess('Account created! Redirecting to dashboard…');
      } else {
        setError(result.error);
      }
      setLoading(false);
    }, 700);
  };

  return (
    <div className="auth-page">
      <div className="auth-orb auth-orb-1" />
      <div className="auth-orb auth-orb-2" />
      <div className="auth-orb auth-orb-3" />

      <div className="auth-card auth-card-wide">
        {/* Brand */}
        <div className="auth-brand">
          <div className="brand-icon">
            <Sparkles size={20} />
          </div>
          <span className="auth-brand-name">SocialComposer</span>
          <span className="auth-badge">V2.0</span>
        </div>

        <div className="auth-heading">
          <h1>Create account</h1>
          <p>Join and start composing for every platform</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          {/* Row: Name + UID */}
          <div className="auth-row">
            <div className="auth-field">
              <label htmlFor="signup-name">Full Name</label>
              <input
                id="signup-name"
                name="name"
                type="text"
                placeholder="Ramyak Singla"
                value={form.name}
                onChange={handleChange}
                autoComplete="name"
              />
            </div>
            <div className="auth-field">
              <label htmlFor="signup-uid">User ID (UID)</label>
              <input
                id="signup-uid"
                name="uid"
                type="text"
                placeholder="e.g. 24bda70028n"
                value={form.uid}
                onChange={handleChange}
                autoComplete="off"
                spellCheck={false}
              />
            </div>
          </div>

          <div className="auth-field">
            <label htmlFor="signup-email">Email Address</label>
            <input
              id="signup-email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              autoComplete="email"
            />
          </div>

          <div className="auth-row">
            <div className="auth-field">
              <label htmlFor="signup-password">Password</label>
              <div className="pw-wrapper">
                <input
                  id="signup-password"
                  name="password"
                  type={showPw ? 'text' : 'password'}
                  placeholder="Min. 6 characters"
                  value={form.password}
                  onChange={handleChange}
                  autoComplete="new-password"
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
            <div className="auth-field">
              <label htmlFor="signup-confirm">Confirm Password</label>
              <div className="pw-wrapper">
                <input
                  id="signup-confirm"
                  name="confirm"
                  type={showPw ? 'text' : 'password'}
                  placeholder="Repeat password"
                  value={form.confirm}
                  onChange={handleChange}
                  autoComplete="new-password"
                />
              </div>
            </div>
          </div>

          {error && (
            <div className="auth-error">
              <AlertCircle size={15} />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="auth-success">
              <CheckCircle2 size={15} />
              <span>{success}</span>
            </div>
          )}

          <button
            type="submit"
            className="btn btn-primary auth-submit"
            disabled={loading || !!success}
          >
            {loading ? (
              <span className="auth-spinner" />
            ) : (
              <>
                <UserPlus size={16} />
                Create Account
              </>
            )}
          </button>
        </form>

        <p className="auth-switch">
          Already have an account?{' '}
          <button type="button" onClick={onGoToLogin} className="auth-link">
            Sign in
          </button>
        </p>
      </div>
    </div>
  );
}
