import React from 'react';

export default function Spinner() {
  return (
    <div className="loader-overlay">
      <div className="loader-wheel spinner-spin"></div>
      <p style={{
        marginTop: '16px',
        fontWeight: '600',
        textTransform: 'uppercase',
        fontSize: '13px',
        letterSpacing: '0.1em',
        color: 'var(--red-f1)'
      }}>
        Loading F1 Data...
      </p>
    </div>
  );
}
