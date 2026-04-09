import React, { useState, useEffect } from 'react';
import PresenceScope from './PresenceScope';
import StatusBadge from './StatusBadge';
import DurationCard from './DurationCard';
import TeacherPanel from './TeacherPanel';
import LiveLandscape from './LiveLandscape';

export default function StudentDashboard({ data, teacherMessages, onLogout }) {
  const [timetable, setTimetable] = useState(null);
  const userName = localStorage.getItem('userName') || 'Student Member';

  useEffect(() => {
    const fetchTimetable = async () => {
      try {
        const res = await fetch('/timetable');
        if (res.ok) {
          const json = await res.json();
          setTimetable(json);
        }
      } catch (err) {
        console.error('Error fetching timetable:', err);
      }
    };
    fetchTimetable();
  }, []);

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
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Tracking: <span style={{ color: 'var(--color-purple)' }}>{data.teacher_name || 'Faculty Coordinator'}</span>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ color: '#1e293b', fontSize: '1rem', fontWeight: 700 }}>{userName}</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Academic Session: 2024-25</div>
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
        
        {/* Left: Faculty Directory & Timetable */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="panel glass-panel">
            <TeacherPanel messages={teacherMessages} />
          </div>
          
          <div className="panel glass-panel">
            <h3 style={{ marginTop: 0, marginBottom: '1.5rem', fontSize: '1.25rem', fontWeight: 800 }}>Class Schedule</h3>
            {timetable ? (
              <div style={{ borderRadius: '14px', overflow: 'hidden', border: '1px solid #f1f5f9' }}>
                <img src={timetable.image} alt="Teacher Timetable" style={{ width: '100%', display: 'block' }} />
                <div style={{ padding: '0.75rem', background: 'white', fontSize: '0.7rem', color: 'var(--text-muted)', textAlign: 'center', borderTop: '1px solid #f1f5f9' }}>
                  Last updated: {new Date(timetable.updated_at).toLocaleString()}
                </div>
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '2rem 1rem', color: 'var(--text-muted)', fontSize: '0.85rem', background: '#f8fafc', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                No timetable uploaded yet by the faculty coordinator.
              </div>
            )}
          </div>
        </div>

        {/* Center: Radar scanner */}
        <div className="panel glass-panel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <h3 style={{ marginTop: 0, marginBottom: '2rem', width: '100%', fontSize: '1.25rem', fontWeight: 800 }}>Digital Presence Radar</h3>
          <div style={{ width: '100%', maxWidth: '280px' }}>
            <PresenceScope status={data.status} durationSeconds={data.duration_seconds} />
          </div>
          
          <div style={{ marginTop: '2.5rem', width: '100%', background: 'white', padding: '1.5rem', borderRadius: '20px', border: '1px solid #f1f5f9', boxShadow: '0 4px 10px rgba(0,0,0,0.02)' }}>
            <DurationCard status={data.status} durationSeconds={data.duration_seconds} />
          </div>
        </div>

        {/* Right: Alerts & Broadcast Status */}
        <div className="panel glass-panel">
          <h3 style={{ marginTop: 0, marginBottom: '1.5rem', fontSize: '1.25rem', fontWeight: 800 }}>Broadcast Status</h3>
          
          <div style={{
            background: 'white',
            padding: '1.5rem',
            borderRadius: '20px',
            border: '1px solid #f1f5f9',
            boxShadow: '0 4px 10px rgba(0,0,0,0.02)',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            marginBottom: '1.5rem'
          }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Current Availability</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', padding: '1rem', background: '#f8fafc', borderRadius: '14px', border: '1px solid #e2e8f0' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: data.status === 'AVAILABLE' ? '#22c55e' : data.status === 'BUSY' ? '#ef4444' : '#94a3b8', boxShadow: `0 0 10px ${data.status === 'AVAILABLE' ? '#22c55e' : data.status === 'BUSY' ? '#ef4444' : '#94a3b8'}` }}></div>
              <span style={{ fontWeight: 800, fontSize: '1.1rem', color: '#1e293b' }}>
                {data.status === 'AVAILABLE' ? 'Available' : data.status === 'BUSY' ? 'Unavailable' : 'Away'}
              </span>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.4 }}>
              {data.status === 'AVAILABLE' ? 'The faculty is currently available for consultations and office drop-ins.' : data.status === 'BUSY' ? 'The faculty is currently focused or in a meeting. Please check back later.' : 'The faculty is currently away from their office/cabin.'}
            </p>
          </div>
          
          <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(0,0,0,0.05)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--color-purple)' }}></div>
              <h4 style={{ margin: 0, color: '#1e293b', fontSize: '0.9rem', fontWeight: 800, textTransform: 'uppercase' }}>Faculty Alerts</h4>
            </div>
            {teacherMessages.length > 0 ? (
              teacherMessages.slice(0, 3).map((m, i) => (
                <div key={i} style={{ background: 'white', padding: '1rem', borderRadius: '16px', fontSize: '0.85rem', marginBottom: '0.75rem', border: '1px solid #f1f5f9', boxShadow: '0 2px 5px rgba(0,0,0,0.02)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <strong style={{ color: 'var(--color-purple)', fontWeight: 700 }}>{m.teacher}</strong>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{m.timestamp}</span>
                  </div>
                  <div style={{ color: '#475569', lineHeight: 1.4 }}>{m.text}</div>
                </div>
              ))
            ) : (
              <div style={{ textAlign: 'center', padding: '2rem 1rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                No active faculty broadcasts at the moment.
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
