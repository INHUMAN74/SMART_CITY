import React, { useState } from 'react';
import StatusBadge from './StatusBadge';
import DurationCard from './DurationCard';
import LiveLandscape from './LiveLandscape';

const DND_TIMES = [
  { label: '15m', val: 15 * 60 },
  { label: '30m', val: 30 * 60 },
  { label: '1h', val: 60 * 60 },
  { label: '2h', val: 120 * 60 },
];

export default function TeacherDashboard({ data, onStatusChange, onPostMessage, onLogout }) {
  const [showDndPrompt, setShowDndPrompt] = useState(false);
  const [messageText, setMessageText] = useState('');
  const [uploadLoading, setUploadLoading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const userName = localStorage.getItem('userName') || 'Faculty Member';

  const handleStatusClick = (status) => {
    if (status === 'BUSY') {
       setShowDndPrompt(true);
    } else {
       onStatusChange(status);
       setShowDndPrompt(false);
    }
  };

  const handleDndConfirm = (seconds) => {
    onStatusChange('BUSY', seconds);
    setShowDndPrompt(false);
  };

  const handleSubmitMessage = (e) => {
    e.preventDefault();
    if (messageText.trim()) {
      onPostMessage(messageText);
      setMessageText('');
    }
  };

  const handleTimetableUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadLoading(true);
    setUploadSuccess(false);

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64String = reader.result;
      try {
        const res = await fetch('/timetable', {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          },
          body: JSON.stringify({ image: base64String })
        });
        if (res.ok) {
          setUploadSuccess(true);
          setTimeout(() => setUploadSuccess(false), 3000);
        }
      } catch (err) {
        console.error('Upload failed', err);
      } finally {
        setUploadLoading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="dashboard-container">
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
        marginBottom: '2rem', background: 'rgba(255,255,255,0.8)', padding: '1.2rem 2.5rem', 
        borderRadius: '24px', boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
        backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.5)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div style={{width: '45px', height: '45px', background: 'var(--color-purple)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800, fontSize: '1.4rem'}}>
            ES
          </div>
          <div>
            <h1 style={{margin: 0, fontSize: '1.5rem', color: '#1e293b', fontWeight: 800}}>EduStatus</h1>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Faculty Control Center</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ color: '#1e293b', fontSize: '1rem', fontWeight: 700 }}>{userName}</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Computer Science Dept.</div>
          </div>
          <button 
            onClick={onLogout}
            style={{ 
              padding: '0.5rem 1rem', 
              borderRadius: '10px', 
              border: '1px solid #e2e8f0', 
              background: 'white',
              fontSize: '0.8rem',
              fontWeight: 700,
              cursor: 'pointer',
              color: 'var(--color-red)'
            }}
          >
            Logout
          </button>
          <StatusBadge status={data.status} />
        </div>
      </div>

      <LiveLandscape status={data.status} />

      <div className="dashboard-layout" style={{ marginTop: '2.5rem' }}>
        
        {/* Left: Presence Control */}
        <div className="panel glass-panel">
          <h3 style={{ marginTop: 0, marginBottom: '1.5rem', fontSize: '1.25rem', fontWeight: 800 }}>Presence Control</h3>
          
          <div className="chip-group" style={{ marginBottom: '1.5rem' }}>
            {['AVAILABLE', 'BUSY', 'NOT_PRESENT'].map(s => (
              <button 
                key={s}
                onClick={() => handleStatusClick(s)}
                className={`status-chip ${data.status === s ? 'active' : ''}`}
                style={{ fontSize: '0.8rem', padding: '12px 5px' }}
              >
                {s === 'AVAILABLE' ? 'Online' : s === 'BUSY' ? 'Focus' : 'Away'}
              </button>
            ))}
          </div>

          <p style={{ fontSize: '0.85rem', color: '#64748b', lineHeight: 1.5, marginBottom: '1.5rem' }}>
            {data.status === 'AVAILABLE' && 'Students can drop in for consultations.'}
            {data.status === 'BUSY' && 'Focus mode active. Notifications are silenced.'}
            {data.status === 'NOT_PRESENT' && 'Currently away from cabin/office.'}
          </p>

          {showDndPrompt && (
            <div style={{ 
              padding: '1.25rem', 
              background: 'rgba(99, 102, 241, 0.05)', 
              border: '1px solid rgba(99, 102, 241, 0.2)', 
              borderRadius: '16px' 
            }}>
              <div style={{ fontWeight: 800, color: 'var(--color-purple)', marginBottom: '0.75rem', fontSize: '0.85rem', textTransform: 'uppercase' }}>Set DND Duration</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
                {DND_TIMES.map(t => (
                  <button 
                    key={t.label}
                    onClick={() => handleDndConfirm(t.val)}
                    style={{ 
                      padding: '10px 5px', 
                      fontSize: '0.8rem', 
                      fontWeight: 700, 
                      background: 'white', 
                      border: '1px solid #e2e8f0', 
                      borderRadius: '10px', 
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                    onMouseOver={e => e.currentTarget.style.borderColor = 'var(--color-purple)'}
                    onMouseOut={e => e.currentTarget.style.borderColor = '#e2e8f0'}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* New Timetable Upload Section */}
          <div style={{ marginTop: '2.5rem', borderTop: '1px solid #f1f5f9', paddingTop: '1.5rem' }}>
            <h3 style={{ margin: '0 0 1rem 0', fontSize: '1rem', fontWeight: 800 }}>Manage Timetable</h3>
            <div style={{ 
              border: '2px dashed #e2e8f0', 
              borderRadius: '16px', 
              padding: '1.5rem', 
              textAlign: 'center',
              position: 'relative',
              background: uploadLoading ? '#f8fafc' : 'white'
            }}>
              {uploadLoading ? (
                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-purple)' }}>Uploading...</div>
              ) : (
                <>
                  {uploadSuccess ? (
                    <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-green)' }}>✅ Timetable Updated!</div>
                  ) : (
                    <>
                      <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>📁</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>Upload timetable image (JPG, PNG)</div>
                      <label style={{ 
                        display: 'inline-block',
                        padding: '8px 16px',
                        background: 'var(--color-primary-light)',
                        color: 'var(--color-primary)',
                        borderRadius: '8px',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        cursor: 'pointer'
                      }}>
                        Select File
                        <input type="file" accept="image/*" style={{ display: 'none' }} onChange={handleTimetableUpload} />
                      </label>
                    </>
                  )}
                </>
              )}
            </div>
          </div>
        </div>

        {/* Center: Real-time Status */}
        <div className="panel glass-panel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: 'fit-content' }}>
          <h3 style={{ marginTop: 0, marginBottom: '1.5rem', width: '100%', fontSize: '1.25rem', fontWeight: 800 }}>Broadcast Preview</h3>
          
          <div style={{ width: '100%', background: 'white', padding: '1rem', borderRadius: '20px', border: '1px solid #f1f5f9', textAlign: 'center', boxShadow: '0 10px 20px rgba(0,0,0,0.02)' }}>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.75rem', letterSpacing: '0.05em' }}>Active Session</div>
            <DurationCard status={data.status} durationSeconds={data.duration_seconds} />
          </div>

          <div style={{ marginTop: '1.5rem', width: '100%', padding: '1.1rem', borderRadius: '16px', background: '#f8fafc', border: '1px solid #e2e8f0' }}>
             <h4 style={{ margin: '0 0 0.4rem 0', fontSize: '0.85rem', color: '#1e293b' }}>Live Monitoring</h4>
             <p style={{ fontSize: '0.75rem', color: '#64748b', lineHeight: 1.4, margin: 0 }}>Your status is automatically synced with the central systems.</p>
          </div>
        </div>

        {/* Right: Messaging Hub */}
        <div className="panel glass-panel">
          <h3 style={{ marginTop: 0, marginBottom: '1.5rem', fontSize: '1.25rem', fontWeight: 800 }}>Messaging Hub</h3>
          <form onSubmit={handleSubmitMessage}>
            <div style={{ position: 'relative' }}>
              <textarea 
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                placeholder="Broadcast a quick update to your students..."
                style={{ 
                  width: '100%', 
                  minHeight: '80px', 
                  padding: '1.8rem 0.8rem 0.8rem 0.8rem', 
                  borderRadius: '14px', 
                  border: '2px solid #f1f5f9', 
                  fontFamily: 'inherit', 
                  fontSize: '0.85rem', 
                  marginBottom: '1rem', 
                  resize: 'none',
                  outline: 'none',
                  transition: 'border-color 0.2s'
                }}
                onFocus={e => e.target.style.borderColor = 'var(--color-purple)'}
                onBlur={e => e.target.style.borderColor = '#f1f5f9'}
              />
              <div style={{ position: 'absolute', bottom: '26px', right: '12px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {messageText.length} chars
              </div>
            </div>
            <button 
              type="submit"
              className="login-btn"
              style={{ margin: 0, background: 'var(--color-purple)', color: 'white' }}
            >
              Post Broadcast
            </button>
          </form>

          <div style={{ marginTop: '2rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
             <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 10px #22c55e' }}></div>
             <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#475569' }}>Synchronized with Student Hub</span>
          </div>
        </div>

      </div>
    </div>
  );
}
