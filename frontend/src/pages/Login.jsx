import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login, loading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!email || !password) {
      setErrorMsg('Please enter both email and password');
      return;
    }

    const res = await login(email, password);
    if (res.success) {
      navigate('/profile');
    } else {
      setErrorMsg(res.message || 'Authentication failed');
    }
  };

  return (
    <div className="container animate-fade-in" style={{ display: 'flex', alignItems: 'center', minHeight: '80vh', paddingTop: '100px' }}>
      <form className="form-card" onSubmit={handleSubmit}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <span style={{ color: 'var(--red-f1)', fontSize: '12px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.1em' }}>F1 Fan Club</span>
          <h2 style={{ fontSize: '30px', textTransform: 'uppercase', marginTop: '4px' }}>Sign In</h2>
        </div>

        {errorMsg && (
          <div style={{
            backgroundColor: 'rgba(239, 68, 68, 0.1)',
            borderLeft: '4px solid var(--color-error)',
            padding: '12px',
            borderRadius: '4px',
            fontSize: '13px',
            color: 'var(--color-error)',
            marginBottom: '20px',
            fontWeight: '600'
          }}>
            ⚠️ {errorMsg}
          </div>
        )}

        <div className="form-group">
          <label className="form-label">Email Address</label>
          <input
            type="email"
            className="form-control"
            placeholder="e.g. driver@f1.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '8px' }} disabled={loading}>
          {loading ? 'Authenticating...' : 'Log In'}
        </button>

        <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '14px', color: 'var(--text-muted)' }}>
          Don't have a fan account?{' '}
          <Link to="/register" style={{ color: 'var(--red-f1)', fontWeight: '600' }}>
            Register Now
          </Link>
        </div>
      </form>
    </div>
  );
}
