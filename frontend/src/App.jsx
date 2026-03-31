import { useState, useEffect } from 'react';
import PresenceScope from './components/PresenceScope';
import StatusBadge from './components/StatusBadge';
import DurationCard from './components/DurationCard';
import HistoryFeed from './components/HistoryFeed';
import BroadcastPanel from './components/BroadcastPanel';
import LiveLandscape from './components/LiveLandscape';

function App() {
  const [data, setData] = useState({
    status: 'NOT_PRESENT',
    since: new Date().toISOString(),
    duration_seconds: 0,
    history: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('/status');
        if (res.ok) {
          const json = await res.json();
          setData(json);
        }
      } catch (err) {
        console.error('Error fetching status:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleStatusChange = async (newStatus) => {
    // Optimistic UI update
    setData(prev => ({ ...prev, status: newStatus, duration_seconds: 0 }));
    try {
      await fetch('/status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
    } catch (e) {
      console.error('Failed to broadcast status manually:', e);
    }
  };

  return (
    <div>
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
        marginBottom: '1.5rem', background: 'white', padding: '1rem 2rem', 
        borderRadius: '20px', boxShadow: '0 4px 15px rgba(0,0,0,0.03)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div style={{width: '40px', height: '40px', background: 'var(--color-purple)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold', fontSize: '1.2rem'}}>
            ES
          </div>
          <h1 style={{margin: 0, fontSize: '1.6rem', color: '#1e293b'}}>EduStatus <span style={{color: 'var(--color-purple)', fontWeight: 400}}>Portal</span></h1>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 600 }}>Welcome back, Prof.</div>
          <StatusBadge status={data.status} />
        </div>
      </div>

      <LiveLandscape status={data.status} />

      <div className="dashboard-layout">
        
        {/* Left: Broadcast options */}
        <div>
          <BroadcastPanel currentStatus={data.status} onStatusChange={handleStatusChange} />
        </div>

        {/* Center: Radar scanner */}
        <div className="panel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <h3 style={{ marginTop: 0, marginBottom: '2rem', width: '100%' }}>Live Radar Scan</h3>
          <div style={{ width: '100%', maxWidth: '300px' }}>
            <PresenceScope status={data.status} durationSeconds={data.duration_seconds} />
          </div>
          
          <div style={{ marginTop: '2.5rem', width: '100%', background: '#f8fafc', padding: '1.5rem', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
            <DurationCard status={data.status} durationSeconds={data.duration_seconds} />
          </div>
        </div>

        {/* Right: History */}
        <div className="panel" style={{ maxHeight: '600px', overflowY: 'auto' }}>
          <h3 style={{ marginTop: 0, marginBottom: '1.5rem' }}>Status History</h3>
          <HistoryFeed history={data.history} />
        </div>

      </div>
    </div>
  );
}

export default App;
