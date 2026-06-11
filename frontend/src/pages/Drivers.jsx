import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import SearchBar from '../components/SearchBar';
import Spinner from '../components/Spinner';

const API_URL = 'http://localhost:5000/api';

export default function Drivers() {
  const { user, favorites, toggleDriverFavorite } = useAuth();
  const [drivers, setDrivers] = useState([]);
  const [filteredDrivers, setFilteredDrivers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewType, setViewType] = useState('table'); // 'table' or 'grid'
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDrivers();
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredDrivers(drivers);
    } else {
      const filtered = drivers.filter(drv => 
        drv.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        drv.nationality.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (drv.team && drv.team.name.toLowerCase().includes(searchQuery.toLowerCase()))
      );
      setFilteredDrivers(filtered);
    }
  }, [searchQuery, drivers]);

  const fetchDrivers = async () => {
    try {
      const res = await fetch(`${API_URL}/drivers`);
      const data = await res.json();
      if (data.success) {
        setDrivers(data.data);
        setFilteredDrivers(data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const isFavorite = (driverId) => {
    return favorites.drivers.some(d => d._id === driverId);
  };

  if (loading) return <Spinner />;

  return (
    <div className="container animate-fade-in" style={{ paddingTop: '120px', paddingBottom: '80px' }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <span style={{ color: 'var(--red-f1)', fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.1em' }}>2026 Season</span>
        <h1 style={{ fontSize: '42px', textTransform: 'uppercase', marginBottom: '16px' }}>Driver Standings</h1>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', mdDirection: 'row', gap: '20px', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <SearchBar value={searchQuery} onChange={setSearchQuery} placeholder="Search drivers by name, nationality, or team..." />
        
        <div style={{ display: 'flex', gap: '12px' }}>
          <button 
            onClick={() => setViewType('table')} 
            className={`btn ${viewType === 'table' ? 'btn-primary' : 'btn-secondary'}`}
          >
            📋 Table View
          </button>
          <button 
            onClick={() => setViewType('grid')} 
            className={`btn ${viewType === 'grid' ? 'btn-primary' : 'btn-secondary'}`}
          >
            🎴 Grid View
          </button>
        </div>
      </div>

      {filteredDrivers.length === 0 ? (
        <div style={{ textAlign: 'center', margin: '80px 0', color: 'var(--text-muted)' }}>
          <h3>No drivers found matching your search.</h3>
        </div>
      ) : viewType === 'table' ? (
        /* TABLE VIEW */
        <div className="table-responsive">
          <table className="f1-table">
            <thead>
              <tr>
                <th>Pos</th>
                <th>Driver</th>
                <th>Nationality</th>
                <th>Team</th>
                <th>Wins</th>
                <th>Podiums</th>
                <th>Pts</th>
                {user && <th style={{ textAlign: 'center' }}>Fav</th>}
              </tr>
            </thead>
            <tbody>
              {filteredDrivers.map((driver, index) => {
                const isLeader = index === 0;
                return (
                  <tr key={driver._id} className={isLeader ? 'leader-row' : ''}>
                    <td className="table-rank">
                      {index + 1}
                      {isLeader && <span className="leader-badge">Leader</span>}
                    </td>
                    <td style={{ fontWeight: '700' }}>
                      <Link to={`/drivers/${driver._id}`} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>#{driver.number}</span>
                        {driver.name}
                        <span style={{ color: 'var(--text-muted)', fontSize: '12px', fontWeight: '500' }}>{driver.code}</span>
                      </Link>
                    </td>
                    <td>{driver.nationality}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span className="team-dot" style={{ backgroundColor: driver.team?.color || 'var(--text-muted)' }}></span>
                        {driver.team ? (
                          <Link to={`/teams/${driver.team._id}`} style={{ fontWeight: '500' }}>
                            {driver.team.name}
                          </Link>
                        ) : 'Independent'}
                      </div>
                    </td>
                    <td>{driver.wins}</td>
                    <td>{driver.podiums}</td>
                    <td style={{ fontWeight: '800', color: 'var(--red-f1)' }}>{driver.points}</td>
                    {user && (
                      <td style={{ textAlign: 'center' }}>
                        <button 
                          onClick={() => toggleDriverFavorite(driver._id)} 
                          style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '20px' }}
                          title={isFavorite(driver._id) ? "Remove from Favorites" : "Add to Favorites"}
                        >
                          {isFavorite(driver._id) ? '❤️' : '🤍'}
                        </button>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        /* GRID VIEW */
        <div className="cards-grid">
          {filteredDrivers.map((driver, index) => (
            <div key={driver._id} className="card">
              <div className="card-driver-accent" style={{ backgroundColor: driver.team?.color || 'var(--border-color)' }}></div>
              <div className="card-driver-header">
                <span className="driver-rank">P{index + 1}</span>
                <span className="driver-number" style={{ borderLeft: `3px solid ${driver.team?.color || 'transparent'}` }}>#{driver.number}</span>
                <span className="driver-code-bg">{driver.code}</span>
              </div>
              <div className="card-driver-body">
                <h3 className="driver-name" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Link to={`/drivers/${driver._id}`}>{driver.name}</Link>
                  {user && (
                    <button 
                      onClick={() => toggleDriverFavorite(driver._id)} 
                      style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px' }}
                    >
                      {isFavorite(driver._id) ? '❤️' : '🤍'}
                    </button>
                  )}
                </h3>
                <div className="driver-team">
                  <span className="team-dot" style={{ backgroundColor: driver.team?.color || 'var(--text-muted)' }}></span>
                  {driver.team ? (
                    <Link to={`/teams/${driver.team._id}`}>{driver.team.name}</Link>
                  ) : 'Independent'}
                </div>
                <div className="driver-stats-summary">
                  <div className="stat-box">
                    <span className="stat-value">{driver.points}</span>
                    <span className="stat-label">Points</span>
                  </div>
                  <div className="stat-box">
                    <span className="stat-value">{driver.wins}</span>
                    <span className="stat-label">Wins</span>
                  </div>
                  <div className="stat-box">
                    <span className="stat-value">{driver.podiums}</span>
                    <span className="stat-label">Podiums</span>
                  </div>
                </div>
              </div>
              <div className="card-footer">
                <Link to={`/drivers/${driver._id}`} className="card-link">
                  Profile Details &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
