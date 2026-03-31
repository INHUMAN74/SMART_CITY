import React from 'react';

export default function LiveLandscape({ status }) {
  const isPresent = status === 'AVAILABLE' || status === 'BUSY';
  
  return (
    <div className="landscape-container">
      <div className="cloud cloud-1"></div>
      <div className="cloud cloud-2"></div>
      
      <div className="tree tree-1"></div>
      <div className="tree tree-2"></div>
      <div className="tree tree-3"></div>
      <div className="tree tree-4"></div>
      
      {/* Avatar character */}
      <div className={`avatar ${!isPresent ? 'avatar-sleeping' : ''}`}>
        {isPresent && (
          <>
            <div className="avatar-eyes">
              <div className="eye"></div>
              <div className="eye"></div>
            </div>
            <div style={{
              width: '14px', height: '7px', borderBottom: '3px solid white', 
              borderRadius: '50%', marginTop: '8px'
            }}></div>
          </>
        )}
      </div>

      {!isPresent && (
        <div style={{
          position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
          background: 'rgba(255, 255, 255, 0.95)', padding: '12px 24px', borderRadius: '30px',
          fontWeight: '800', boxShadow: '0 4px 15px rgba(0,0,0,0.1)', color: '#475569',
          fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '8px'
        }}>
          Teacher is Away <span style={{fontSize: '1.5rem'}}>💤</span>
        </div>
      )}
      
      {isPresent && (
        <div style={{
          position: 'absolute', top: '20px', left: '50%', transform: 'translateX(-50%)',
          background: status === 'AVAILABLE' ? '#dcfce7' : '#fee2e2', 
          color: status === 'AVAILABLE' ? '#166534' : '#991b1b',
          padding: '8px 20px', borderRadius: '30px',
          fontWeight: '800', boxShadow: '0 4px 15px rgba(0,0,0,0.1)', fontSize: '1rem',
          border: `2px solid ${status === 'AVAILABLE' ? '#86efac' : '#fca5a5'}`
        }}>
          {status === 'AVAILABLE' ? '🎯 Online & Ready!' : '⛔ Focus Mode / Do Not Disturb'}
        </div>
      )}
    </div>
  );
}
