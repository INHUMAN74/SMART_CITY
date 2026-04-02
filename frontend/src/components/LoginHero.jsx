import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LoginHero() {
  const navigate = useNavigate();
  const [role, setRole] = useState('teacher'); // 'teacher' or 'student'

  const handleSignIn = () => {
    if (role === 'teacher') {
      navigate('/teacher');
    } else {
      navigate('/student');
    }
  };

  return (
    <div style={{
      flex: 1,
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Mesh Background */}
      <div className="mesh-bg"></div>

      <div className="hero-container">
        
        {/* Left Column: Hero Content */}
        <div style={{ textAlign: 'left' }}>
          <div className="hero-badge">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '6px' }}>
              <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
            </svg>
            EduStatus Academic Portal
          </div>
          
          <h1 className="hero-title">
            Manage your <br />
            <span>Academic Presence</span> <br />
            with precision.
          </h1>
          
          <p className="hero-subtext">
            A centralized intelligence hub for faculty scheduling and student coordination. 
            Seamless, real-time, and authoritative.
          </p>
        </div>

        {/* Right Column: Login Card */}
        <div className="login-card">
          <div className="login-toggle">
            <button 
              className={`toggle-item ${role === 'teacher' ? 'active' : ''}`}
              onClick={() => setRole('teacher')}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                </svg>
                <div>
                  <span className="toggle-label">Teacher</span>
                  <span className="toggle-sub">Schedule & Manage</span>
                </div>
              </div>
            </button>
            <button 
              className={`toggle-item ${role === 'student' ? 'active' : ''}`}
              onClick={() => setRole('student')}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
                </svg>
                <div>
                  <span className="toggle-label">Student</span>
                  <span className="toggle-sub">View Availability</span>
                </div>
              </div>
            </button>
          </div>

          <div style={{ padding: '0 0.5rem' }}>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.5rem', color: 'var(--text-dark)' }}>Welcome back</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem', fontSize: '0.95rem' }}>
              Enter your academic credentials to access your dashboard.
            </p>

            <div className="input-container">
              <label className="input-label">Academic Email</label>
              <div className="input-wrapper">
                <span className="input-icon">@</span>
                <input type="email" placeholder="demo@university.edu" />
              </div>
            </div>

            <div className="input-container">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '8px' }}>
                <label className="input-label" style={{ marginBottom: 0 }}>Access Key</label>
                <a href="#" style={{ fontSize: '11px', fontWeight: 700, color: 'var(--color-primary)', textDecoration: 'none' }}>Forgot?</a>
              </div>
              <div className="input-wrapper">
                <span className="input-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                  </svg>
                </span>
                <input type="password" placeholder="••••••••••••" />
                <span style={{ position: 'absolute', right: '1rem', color: 'var(--text-muted)', cursor: 'pointer' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
                  </svg>
                </span>
              </div>
            </div>

            <button className="signin-btn" onClick={handleSignIn}>
              Sign In to EduStatus 
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
