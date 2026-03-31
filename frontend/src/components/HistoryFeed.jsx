export default function HistoryFeed({ history }) {
  if (!history || history.length === 0) {
    return <p style={{ color: '#555', fontStyle: 'italic' }}>No history available yet.</p>;
  }

  const formatTime = (isoString) => {
    const d = new Date(isoString);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  const formatDur = (secs) => {
    if (secs < 60) return `${Math.floor(secs)}s`;
    return `${Math.floor(secs / 60)}m ${Math.floor(secs % 60)}s`;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      {history.map((entry, i) => (
        <div key={i} className="history-item">
          <div>
            <span className={`status-badge badge-small status-${entry.status}`} style={{ margin: 0, border: '1px solid', boxShadow: 'none' }}>
              {entry.status}
            </span>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div className="mono-font" style={{ fontSize: '0.85rem' }}>{formatTime(entry.timestamp)}</div>
            <div style={{ fontSize: '0.75rem', color: '#666' }}>lasted {formatDur(entry.duration_seconds)}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
