export default function StatusBadge({ status }) {
  const displayLabels = {
    AVAILABLE: 'Available',
    BUSY: 'Busy',
    NOT_PRESENT: 'Not Present'
  };

  return (
    <div className={`status-badge status-${status}`}>
      {displayLabels[status] || status}
    </div>
  );
}
