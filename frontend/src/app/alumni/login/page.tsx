'use client';

import React, { useState } from 'react';

export default function AlumniLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email || !password) {
      setError('Please enter your email and password.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/v1/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, role: 'ALUMNI' }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body?.message ?? 'Invalid email or password.');
      }

      // On success, redirect to alumni dashboard
      window.location.href = '/alumni/dashboard';
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">
      <div className="login-layout">

        {/* Left panel */}
        <aside className="login-sidebar">
          <div className="login-sidebar-inner">
            <div className="login-logo-mark">C1</div>
            <h1 className="login-sidebar-title">Welcome Back, Alumni</h1>
            <p className="login-sidebar-body">
              Sign in to access your alumni portal — request documents, apply for your ID, and track your clearance.
            </p>
            <ul className="login-sidebar-features">
              <li>📄 Request official documents (TOR, Diploma)</li>
              <li>🪪 Apply for your Alumni ID card</li>
              <li>✅ Track your clearance routing</li>
              <li>🔔 Receive real-time status updates</li>
            </ul>
          </div>
        </aside>

        {/* Login form */}
        <section className="login-form-panel">
          <div className="login-form-inner">
            <h2 className="login-title">Sign In</h2>
            <p className="login-subtitle">Alumni Portal — Campus One</p>

            {error && <div className="login-error">{error}</div>}

            <form onSubmit={handleLogin} noValidate id="alumni-login-form">
              <div className="login-field">
                <label htmlFor="login-email" className="login-label">
                  Email Address
                </label>
                <input
                  id="login-email"
                  type="email"
                  className="login-input"
                  placeholder="your@email.com"
                  value={email}
                  autoComplete="email"
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="login-field">
                <div className="login-label-row">
                  <label htmlFor="login-password" className="login-label">
                    Password
                  </label>
                  <a href="/alumni/forgot-password" className="login-forgot">
                    Forgot password?
                  </a>
                </div>
                <div className="login-password-wrap">
                  <input
                    id="login-password"
                    type={showPass ? 'text' : 'password'}
                    className="login-input"
                    placeholder="Enter your password"
                    value={password}
                    autoComplete="current-password"
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    className="login-eye-btn"
                    onClick={() => setShowPass((p) => !p)}
                    aria-label="Toggle password visibility"
                  >
                    {showPass ? '🙈' : '👁️'}
                  </button>
                </div>
              </div>

              <button
                id="submit-login"
                type="submit"
                className="login-btn-primary"
                disabled={loading}
              >
                {loading ? 'Signing in…' : 'Sign In'}
              </button>
            </form>

            <p className="login-register-row">
              Don&apos;t have an account?{' '}
              <a href="/alumni" className="login-register-link">
                Register here
              </a>
            </p>

            <div className="login-divider">
              <span>Alumni Portal only</span>
            </div>
            <p className="login-admin-note">
              Are you an admin?{' '}
              <a href="/admin/alumni" className="login-register-link">
                Alumni Admin
              </a>
              {' · '}
              <a href="/admin/super" className="login-register-link">
                Super Admin
              </a>
            </p>
          </div>
        </section>
      </div>

      <style>{loginStyles}</style>
    </main>
  );
}

const loginStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

  .login-page {
    min-height: 100vh;
    background: #0f0f0f;
    font-family: 'Inter', sans-serif;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
  }

  .login-layout {
    display: flex;
    width: 100%;
    max-width: 900px;
    background: #1a1a1a;
    border-radius: 24px;
    overflow: hidden;
    box-shadow: 0 30px 80px rgba(0,0,0,0.6);
    min-height: 580px;
  }

  /* Sidebar */
  .login-sidebar {
    width: 340px;
    flex-shrink: 0;
    background: linear-gradient(160deg, #F5A623 0%, #e8940f 100%);
    padding: 52px 40px;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  .login-sidebar-inner { max-width: 280px; }
  .login-logo-mark {
    width: 52px; height: 52px;
    background: #111;
    border-radius: 14px;
    display: flex; align-items: center; justify-content: center;
    font-size: 18px; font-weight: 800; color: #F5A623;
    margin-bottom: 28px;
  }
  .login-sidebar-title {
    font-size: 26px; font-weight: 800; color: #111;
    margin: 0 0 14px; line-height: 1.2;
  }
  .login-sidebar-body {
    font-size: 14px; color: rgba(0,0,0,0.65);
    line-height: 1.6; margin: 0 0 28px;
  }
  .login-sidebar-features {
    list-style: none; padding: 0; margin: 0;
    display: flex; flex-direction: column; gap: 10px;
  }
  .login-sidebar-features li { font-size: 13px; color: #111; font-weight: 500; }

  /* Form panel */
  .login-form-panel {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 52px 48px;
  }
  .login-form-inner { width: 100%; max-width: 360px; }

  .login-title {
    font-size: 28px; font-weight: 800; color: #fff;
    margin: 0 0 6px;
  }
  .login-subtitle { font-size: 13px; color: #666; margin: 0 0 32px; }

  /* Error */
  .login-error {
    background: rgba(220,38,38,0.12);
    border: 1px solid rgba(220,38,38,0.3);
    color: #f87171;
    border-radius: 10px;
    padding: 12px 16px;
    font-size: 13px;
    margin-bottom: 20px;
  }

  /* Field */
  .login-field { margin-bottom: 18px; }
  .login-label-row {
    display: flex; justify-content: space-between; align-items: center;
    margin-bottom: 6px;
  }
  .login-label { display: block; font-size: 12px; font-weight: 600; color: #ccc; margin-bottom: 6px; }
  .login-forgot { font-size: 12px; color: #F5A623; font-weight: 600; text-decoration: none; }
  .login-forgot:hover { text-decoration: underline; }

  .login-input {
    width: 100%; box-sizing: border-box;
    background: #111;
    border: 1.5px solid #2a2a2a;
    border-radius: 10px;
    padding: 12px 14px;
    font-size: 14px;
    color: #fff;
    font-family: 'Inter', sans-serif;
    transition: border-color 0.15s;
  }
  .login-input:focus { outline: none; border-color: #F5A623; }
  .login-input::placeholder { color: #555; }

  .login-password-wrap { position: relative; }
  .login-password-wrap .login-input { padding-right: 44px; }
  .login-eye-btn {
    position: absolute; right: 12px; top: 50%; transform: translateY(-50%);
    background: none; border: none; cursor: pointer; font-size: 16px; padding: 4px;
  }

  /* Button */
  .login-btn-primary {
    display: block; width: 100%;
    background: #F5A623; color: #111;
    font-size: 16px; font-weight: 800;
    border: none; border-radius: 12px; padding: 15px;
    cursor: pointer; font-family: 'Inter', sans-serif;
    transition: background 0.15s, transform 0.1s;
    margin-top: 8px;
  }
  .login-btn-primary:hover { background: #e8940f; }
  .login-btn-primary:active { transform: scale(0.98); }
  .login-btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }

  .login-register-row {
    font-size: 13px; color: #888;
    text-align: center; margin: 20px 0 0;
  }
  .login-register-link { color: #F5A623; font-weight: 600; text-decoration: none; }
  .login-register-link:hover { text-decoration: underline; }

  .login-divider {
    display: flex; align-items: center; gap: 12px;
    margin: 24px 0 14px;
  }
  .login-divider::before, .login-divider::after {
    content: ''; flex: 1; height: 1px; background: #2a2a2a;
  }
  .login-divider span { font-size: 11px; color: #555; white-space: nowrap; }

  .login-admin-note { font-size: 12px; color: #666; text-align: center; margin: 0; }

  @media (max-width: 700px) {
    .login-layout { flex-direction: column; }
    .login-sidebar { width: 100%; padding: 36px 28px; }
    .login-form-panel { padding: 36px 28px; }
  }
`;
