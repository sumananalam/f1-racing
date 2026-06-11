import React from 'react';
import { useAuth } from '../context/AuthContext';

export default function Alert() {
  const { alert, setAlert } = useAuth();

  if (!alert) return null;

  const getAlertIcon = (type) => {
    switch (type) {
      case 'success': return '✅';
      case 'warning': return '⚠️';
      case 'error': return '🚨';
      case 'info':
      default: return 'ℹ️';
    }
  };

  return (
    <div className="alert-container">
      <div className={`alert-toast alert-${alert.type}`}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span>{getAlertIcon(alert.type)}</span>
          <span>{alert.message}</span>
        </div>
        <button className="alert-close" onClick={() => setAlert(null)}>
          &times;
        </button>
      </div>
    </div>
  );
}
