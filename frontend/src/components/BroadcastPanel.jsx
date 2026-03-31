import React from 'react';

export default function BroadcastPanel({ currentStatus, onStatusChange }) {
  const options = [
    { id: 'AVAILABLE', label: 'Available', desc: 'Students can drop in', color: '#22c55e' },
    { id: 'BUSY', label: 'Unavailable', desc: 'Focus mode or Meeting', color: '#ef4444' },
    { id: 'NOT_PRESENT', label: 'Away', desc: 'Out of Cabin', color: '#94a3b8' }
  ];

  return (
    <div className="panel">
      <h3 style={{ marginTop: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        Broadcast Your Status 
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 20h.01"/><path d="M2 8.82a15 15 0 0 1 20 0"/><path d="M5 12.82a10 10 0 0 1 14 0"/><path d="M8.5 16.42a5 5 0 0 1 7 0"/>
        </svg>
      </h3>
      
      <div>
        {options.map(opt => (
          <div 
            key={opt.id}
            className={`broadcast-option ${currentStatus === opt.id ? 'active' : ''}`}
            onClick={() => onStatusChange(opt.id)}
          >
            <div className="status-dot" style={{ backgroundColor: opt.color }}></div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: '1.05rem', color: '#1e293b' }}>{opt.label}</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '2px' }}>{opt.desc}</div>
            </div>
            {currentStatus === opt.id && (
              <div style={{ color: 'var(--color-purple)' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
