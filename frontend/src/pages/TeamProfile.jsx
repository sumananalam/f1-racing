import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Spinner from '../components/Spinner';

const API_URL = 'http://localhost:5000/api';

export default function TeamProfile() {
  const { id } = useParams();
  const { user, favorites, toggleTeamFavorite } = useAuth();
  const [team, setTeam] = useState(null);
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const res = await fetch(`${API_URL}/teams/${id}`);
        const data = await res.json();
        if (data.success) {
          setTeam(data.data);
          setDrivers(data.drivers || []);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchTeam();
  }, [id]);

  const isFavorite = () => {
    return favorites.teams.some(t => t._id === id);
  };

  if (loading) return <Spinner />;

  if (!team) {
    return (
      <div className="container" style={{ paddingTop: '120px', textAlign: 'center' }}>
        <h2>Constructor Team Not Found</h2>
        <Link to="/teams" className="btn btn-primary" style={{ marginTop: '20px' }}>
          Back to Constructors
        </Link>
      </div>
    );
  }

  return (
    <div className="container animate-fade-in" style={{ paddingTop: '120px', paddingBottom: '80px' }}>
      <Link to="/teams" className="btn btn-secondary" style={{ marginBottom: '32px' }}>
        &larr; Back to Constructors
      </Link>

      <div className="profile-header" style={{ borderLeft: `8px solid ${team.color || 'var(--red-f1)'}` }}>
        <div style={{ padding: '0 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
          <div>
            <span style={{ fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', color: 'var(--red-f1)', letterSpacing: '0.1em' }}>
              Formula 1 Constructor
            </span>
            <h1 style={{ fontSize: '48px', textTransform: 'uppercase', lineHeight: '1', marginTop: '4px' }}>{team.name}</h1>
            <p style={{ fontSize: '16px', opacity: 0.8, marginTop: '8px' }}>
              HQ: {team.hq || 'Unknown'}
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            {user && (
              <button 
                onClick={() => toggleTeamFavorite(team._id)} 
                className="btn btn-secondary"
                style={{ fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                {isFavorite() ? '❤️ Favorited' : '🤍 Add Favorite'}
              </button>
            )}
          </div>
        </div>
        <div className="hero-bg-decor" style={{ fontSize: '180px', right: '40px', bottom: '-20px' }}>TEAM</div>
      </div>

      <div className="circuit-card" style={{ gridTemplateColumns: '1fr 2fr' }}>
        {/* Specifications */}
        <div>
          <h3 style={{ textTransform: 'uppercase', marginBottom: '24px', fontSize: '18px', borderBottom: '2px solid var(--border-color)', paddingBottom: '8px' }}>
            Technical Info
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
              <span style={{ color: 'var(--text-muted)' }}>Team Principal</span>
              <span style={{ fontWeight: '600' }}>{team.principal}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
              <span style={{ color: 'var(--text-muted)' }}>Chassis</span>
              <span style={{ fontWeight: '600' }}>{team.chassis || 'N/A'}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
              <span style={{ color: 'var(--text-muted)' }}>Engine Supplier</span>
              <span style={{ fontWeight: '600' }}>{team.engine || 'N/A'}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
              <span style={{ color: 'var(--text-muted)' }}>World Championships</span>
              <span style={{ fontWeight: '800', fontSize: '18px', color: 'var(--red-f1)' }}>{team.championships}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
              <span style={{ color: 'var(--text-muted)' }}>Season Points</span>
              <span style={{ fontWeight: '700' }}>{team.points}</span>
            </div>
          </div>
        </div>

        {/* Drivers List */}
        <div>
          <h3 style={{ textTransform: 'uppercase', marginBottom: '24px', fontSize: '18px', borderBottom: '2px solid var(--border-color)', paddingBottom: '8px' }}>
            Active Team Drivers
          </h3>
          {drivers.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>
              No drivers are currently registered under this constructor.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {drivers.map(driver => (
                <div 
                  key={driver._id} 
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    backgroundColor: 'var(--table-header)',
                    padding: '16px 24px',
                    borderRadius: 'var(--border-radius)',
                    borderLeft: `4px solid ${team.color || 'var(--border-color)'}`
                  }}
                >
                  <div>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: '600' }}>#{driver.number}</span>
                    <h4 style={{ fontSize: '16px', fontWeight: '700' }}>
                      <Link to={`/drivers/${driver._id}`} style={{ color: 'var(--text-main)' }}>
                        {driver.name} ({driver.code})
                      </Link>
                    </h4>
                  </div>
                  <div style={{ display: 'flex', gap: '24px', fontSize: '14px' }}>
                    <div>
                      <span style={{ color: 'var(--text-muted)', fontSize: '11px', display: 'block', textTransform: 'uppercase' }}>Points</span>
                      <span style={{ fontWeight: '700' }}>{driver.points}</span>
                    </div>
                    <div>
                      <span style={{ color: 'var(--text-muted)', fontSize: '11px', display: 'block', textTransform: 'uppercase' }}>Wins</span>
                      <span style={{ fontWeight: '700' }}>{driver.wins}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
