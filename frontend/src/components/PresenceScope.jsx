import { useState, useEffect } from 'react';

export default function PresenceScope({ status, durationSeconds }) {
  const [blipPos, setBlipPos] = useState({ x: 50, y: 50 });
  
  useEffect(() => {
    if (status !== 'NOT_PRESENT') {
      setBlipPos({
        x: 20 + Math.random() * 60,
        y: 20 + Math.random() * 60
      });
    }
  }, [status === 'NOT_PRESENT']);

  const isVisible = status === 'AVAILABLE' || status === 'BUSY';
  const blipColor = status === 'BUSY' ? '#ef4444' : '#22c55e';

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      <div className="radar-container">
        
        <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}>
          <g className="radar-rings">
            <circle cx="50%" cy="50%" r="20%" />
            <circle cx="50%" cy="50%" r="35%" />
            <circle cx="50%" cy="50%" r="50%" />
          </g>
          <g className="radar-lines">
            <line x1="50%" y1="0" x2="50%" y2="100%" />
            <line x1="0" y1="50%" x2="100%" y2="50%" />
          </g>
        </svg>

        <div className="radar-sweep"></div>

        {isVisible && (
          <div 
            className="radar-blip blip-pulse"
            style={{ 
              left: `${blipPos.x}%`, 
              top: `${blipPos.y}%`,
              backgroundColor: blipColor,
              color: blipColor
            }}
          ></div>
        )}

        <div className="radar-overlay-text" style={{ top: '15px', left: '20px' }}>
          Target Scanner
        </div>
        <div className="radar-overlay-text" style={{ bottom: '15px', right: '20px' }}>
          T+ {formatDuration(durationSeconds)}
        </div>
      </div>
    </div>
  );
}
