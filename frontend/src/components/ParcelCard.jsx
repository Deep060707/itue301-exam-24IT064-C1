const STATUS_COLORS = {
  booked: '#2563eb',
  'in-transit': '#ea580c',
  'out-for-delivery': '#9333ea',
  delivered: '#16a34a',
  cancelled: '#6b7280',
};

function ParcelCard({
  trackingId,
  destinationCity,
  weightKg,
  serviceType,
  status,
  charge,
  onCancel,
}) {
  const badgeColor = STATUS_COLORS[status] || '#6b7280';

  return (
    <div
      className="card"
      style={{
        marginBottom: '12px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '12px',
      }}
    >
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
          <strong style={{ fontSize: '16px' }}>{trackingId}</strong>

          <span
            style={{
              backgroundColor: badgeColor,
              color: '#ffffff',
              padding: '3px 10px',
              borderRadius: '999px',
              fontSize: '12px',
              fontWeight: 600,
              textTransform: 'uppercase',
            }}
          >
            {status}
          </span>

          {serviceType === 'express' && (
            <span
              style={{
                backgroundColor: '#fef3c7',
                color: '#b45309',
                border: '1px solid #f59e0b',
                padding: '2px 8px',
                borderRadius: '6px',
                fontSize: '11px',
                fontWeight: 700,
              }}
            >
              EXPRESS
            </span>
          )}
        </div>

        <div style={{ fontSize: '14px', color: '#4b5563' }}>
          <span>Destination: <strong>{destinationCity}</strong></span>
          {' · '}
          <span>Weight: <strong>{weightKg} kg</strong></span>
          {' · '}
          <span>Service: <strong>{serviceType}</strong></span>
          {' · '}
          <span>Charge: <strong>₹{charge}</strong></span>
        </div>
      </div>

      {status === 'booked' && (
        <button className="btn btn-danger" onClick={() => onCancel(trackingId)}>
          Cancel
        </button>
      )}
    </div>
  );
}

export default ParcelCard;
