import React, { useState } from 'react';
import styled from 'styled-components';
import { useHistory } from 'react-router-dom';

const Wrap = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: var(--nb-bg);
  color: var(--nb-text);
`;

const Panel = styled.div`
  width: 100%;
  max-width: 430px;
  background: var(--nb-surface);
  border: 1px solid var(--nb-border);
  border-radius: 18px;
  padding: 32px 28px;
`;

const Badge = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: var(--nb-accent);
  color: var(--nb-accent-text);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 1.2rem;
  margin-bottom: 14px;
`;

const Input = styled.input`
  width: 100%;
  padding: 11px 12px;
  border-radius: 10px;
  border: 1px solid var(--nb-border);
  background: var(--nb-bg);
  color: var(--nb-text);
  margin-top: 6px;
  font-size: 0.94rem;
`;

const PrimaryBtn = styled.button`
  width: 100%;
  border: none;
  background: var(--nb-accent);
  color: var(--nb-accent-text);
  border-radius: 10px;
  padding: 12px;
  font-size: 0.94rem;
  font-weight: 700;
  cursor: pointer;
  margin-top: 16px;
`;

const Notice = styled.div`
  margin-top: 16px;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--nb-surface-alt);
  font-size: 0.8rem;
  color: var(--nb-muted);
`;

export default function Login() {
  const history = useHistory();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [remember, setRemember] = useState(false);
  const [message, setMessage] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setMessage('Please enter both your email/username and password.');
      return;
    }
    setMessage('UI Preview Mode: Real authentication backend is not configured yet. Redirecting to dashboard…');
    setTimeout(() => history.push('/'), 800);
  }

  return (
    <Wrap>
      <Panel>
        <Badge>N</Badge>
        <h1 style={{ margin: 0, fontSize: '1.5rem', letterSpacing: '-0.02em' }}>
          Welcome to NexaBank
        </h1>
        <p style={{ margin: '6px 0 22px', color: 'var(--nb-muted)', fontSize: '0.92rem' }}>
          Welcome, Shreya Panekar! Sign in to continue to your dashboard.
        </p>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 14 }}>
            <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>
              Email or Username
              <Input
                type="text"
                placeholder="you@nexabank.example"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>
          </div>

          <div style={{ marginBottom: 12 }}>
            <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>
              Password
              <div style={{ position: 'relative' }}>
                <Input
                  type={showPwd ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPwd((v) => !v)}
                  style={{
                    position: 'absolute',
                    right: 10,
                    top: '55%',
                    transform: 'translateY(-50%)',
                    border: 'none',
                    background: 'transparent',
                    color: 'var(--nb-muted)',
                    cursor: 'pointer',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                  }}
                >
                  {showPwd ? 'Hide' : 'Show'}
                </button>
              </div>
            </label>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.82rem' }}>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              Remember me
            </label>
            <button
              type="button"
              onClick={() => setMessage('Password reset requires a backend auth service.')}
              style={{ border: 'none', background: 'transparent', color: 'var(--nb-accent)', cursor: 'pointer', fontWeight: 600 }}
            >
              Forgot password?
            </button>
          </div>

          {message && (
            <p style={{ margin: '12px 0 0', fontSize: '0.82rem', color: 'var(--nb-accent)' }}>{message}</p>
          )}

          <PrimaryBtn type="submit">Log In</PrimaryBtn>
        </form>

        <Notice>
          Security note: This is a frontend preview screen. Do not enter real banking passwords.
          Production auth requires hashed passwords, backend login APIs, and HTTP-only cookies.
        </Notice>
      </Panel>
    </Wrap>
  );
}
