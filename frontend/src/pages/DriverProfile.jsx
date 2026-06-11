import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Spinner from '../components/Spinner';

const API_URL = 'http://localhost:5000/api';

export default function DriverProfile() {
  const { id } = useParams();
  const { user, favorites, toggleDriverFavorite } = useAuth();
  const [driver, setDriver] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDriver = async () => {
      try {
        const res = await fetch(`${API_URL}/drivers/${id}`);
        const data = await res.json();
        if (data.success) {
          setDriver(data.data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDriver();
  }, [id]);

  const isFavorite = () => {
    return favorites.drivers.some(d => d._id === id);
  };

  if (loading) return <Spinner />;

  if (!driver) {
    return (
      <div className="container" style={{ paddingTop: '120px', textAlign: 'center' }}>
        <h2>Driver Profile Not Found</h2>
        <Link to="/drivers" className="btn btn-primary" style={{ marginTop: '20px' }}>
          Back to Standings
        </Link>
      </div>
    );
  }

  return (
    <div className="container animate-fade-in" style={{ paddingTop: '120px', paddingBottom: '80px' }}>
      <Link to="/drivers" className="btn btn-secondary" style={{ marginBottom: '32px' }}>
        &larr; Back to Standings
      </Link>

      <div className="profile-header" style={{ borderLeft: `8px solid ${driver.team?.color || 'var(--red-f1)'}` }}>
        <div style={{ padding: '0 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '12px' }}>
              <span style={{ fontSize: '24px', fontWeight: '800', backgroundColor: 'rgba(255,255,255,0.1)', padding: '4px 12px', borderRadius: '8px' }}>
                #{driver.number}
              </span>
              <span style={{ fontSize: '18px', fontWeight: '600', opacity: 0.8 }}>
                {driver.code}
              </span>
            </div>
            <h1 style={{ fontSize: '48px', textTransform: 'uppercase', lineHeight: '1' }}>{driver.name}</h1>
            <p style={{ fontSize: '18px', color: 'var(--red-f1)', fontWeight: '600', marginTop: '8px' }}>
              {driver.nationality}
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            {user && (
              <button 
                onClick={() => toggleDriverFavorite(driver._id)} 
                className="btn btn-secondary"
                style={{ fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                {isFavorite() ? '❤️ Favorited' : '🤍 Add Favorite'}
              </button>
            )}
          </div>
        </div>
        <div className="hero-bg-decor" style={{ fontSize: '250px', right: '40px', bottom: '-40px' }}>{driver.code}</div>
      </div>

      <div className="circuit-card" style={{ gridTemplateColumns: '1fr 2fr' }}>
        {/* Statistics Columns */}
        <div>
          <h3 style={{ textTransform: 'uppercase', marginBottom: '24px', fontSize: '18px', borderBottom: '2px solid var(--border-color)', paddingBottom: '8px' }}>
            Career Stats
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
              <span style={{ color: 'var(--text-muted)' }}>Championships</span>
              <span style={{ fontWeight: '800', fontSize: '18px', color: 'var(--red-f1)' }}>{driver.championships}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
              <span style={{ color: 'var(--text-muted)' }}>Grand Prix Wins</span>
              <span style={{ fontWeight: '700' }}>{driver.wins}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
              <span style={{ color: 'var(--text-muted)' }}>Podiums</span>
              <span style={{ fontWeight: '700' }}>{driver.podiums}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
              <span style={{ color: 'var(--text-muted)' }}>Season Points</span>
              <span style={{ fontWeight: '700' }}>{driver.points}</span>
            </div>
            {driver.dob && (
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '8px' }}>
                <span style={{ color: 'var(--text-muted)' }}>Date of Birth</span>
                <span style={{ fontWeight: '600' }}>{new Date(driver.dob).toLocaleDateString()}</span>
              </div>
            )}
          </div>
        </div>

        {/* Biography & Team Links */}
        <div>
          <h3 style={{ textTransform: 'uppercase', marginBottom: '20px', fontSize: '18px', borderBottom: '2px solid var(--border-color)', paddingBottom: '8px' }}>
            Biography & Team
          </h3>
          {driver.team && (
            <div style={{ 
              backgroundColor: 'var(--table-header)', 
              padding: '16px 24px', 
              borderRadius: 'var(--border-radius)', 
              marginBottom: '24px',
              borderLeft: `4px solid ${driver.team.color || 'var(--border-color)'}`,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div>
                <span style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: '700' }}>Active Constructor</span>
                <h4 style={{ fontSize: '18px', fontWeight: '700' }}>{driver.team.name}</h4>
              </div>
              <Link to={`/teams/${driver.team._id}`} className="btn btn-secondary btn-sm">
                View Constructor &rarr;
              </Link>
            </div>
          )}
          <p style={{ fontSize: '16px', lineHeight: '1.8', color: 'var(--text-muted)' }}>
            {driver.bio || 'Biography data is currently being gathered for this driver.'}
          </p>
        </div>
      </div>
    </div>
  );
}
