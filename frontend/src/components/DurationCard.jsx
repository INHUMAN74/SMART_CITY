import { useState, useEffect } from 'react';

export default function DurationCard({ status, durationSeconds }) {
  const [localSeconds, setLocalSeconds] = useState(durationSeconds || 0);

  useEffect(() => {
    setLocalSeconds(durationSeconds || 0);
  }, [durationSeconds]);

  useEffect(() => {
    const timer = setInterval(() => {
      setLocalSeconds(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const mins = Math.floor(localSeconds / 60);
  const secs = Math.floor(localSeconds % 60);

  const prefix = status === 'AVAILABLE' ? 'Available since' :
                 status === 'BUSY' ? 'Busy since' : 'Away for';

  const color = status === 'AVAILABLE' ? '#166534' :
                status === 'BUSY' ? '#991b1b' : '#475569';

  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ color: '#64748b', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.5rem' }}>
        {prefix}
      </div>
      <div className="duration-card" style={{ color }}>
        {mins}m {secs.toString().padStart(2, '0')}s
      </div>
    </div>
  );
}
