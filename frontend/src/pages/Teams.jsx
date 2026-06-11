import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import SearchBar from '../components/SearchBar';
import Spinner from '../components/Spinner';

const API_URL = 'http://localhost:5000/api';

export default function Teams() {
  const { user, favorites, toggleTeamFavorite } = useAuth();
  const [teams, setTeams] = useState([]);
  const [filteredTeams, setFilteredTeams] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTeams();
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredTeams(teams);
    } else {
      const filtered = teams.filter(tm => 
        tm.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tm.engine.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tm.hq.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredTeams(filtered);
    }
  }, [searchQuery, teams]);

  const fetchTeams = async () => {
    try {
      const res = await fetch(`${API_URL}/teams`);
      const data = await res.json();
      if (data.success) {
        setTeams(data.data);
        setFilteredTeams(data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const isFavorite = (teamId) => {
    return favorites.teams.some(t => t._id === teamId);
  };

  if (loading) return <Spinner />;

  return (
    <div className="container animate-fade-in" style={{ paddingTop: '120px', paddingBottom: '80px' }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <span style={{ color: 'var(--red-f1)', fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.1em' }}>2026 Season</span>
        <h1 style={{ fontSize: '42px', textTransform: 'uppercase', marginBottom: '16px' }}>Constructor Standings</h1>
      </div>

      <SearchBar value={searchQuery} onChange={setSearchQuery} placeholder="Search constructors by name, engine, or headquarters..." />

      {filteredTeams.length === 0 ? (
        <div style={{ textAlign: 'center', margin: '80px 0', color: 'var(--text-muted)' }}>
          <h3>No constructor teams found matching your search.</h3>
        </div>
      ) : (
        <div className="cards-grid">
          {filteredTeams.map((team, index) => {
            const isLeader = index === 0;
            return (
              <div key={team._id} className="card" style={{ borderTop: `5px solid ${team.color || 'var(--border-color)'}` }}>
                <div style={{ padding: '24px', flexGrow: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                    <span className="driver-rank">P{index + 1} {isLeader && <span className="leader-badge" style={{ fontSize: '8px' }}>Leader</span>}</span>
                    {user && (
                      <button 
                        onClick={() => toggleTeamFavorite(team._id)} 
                        style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '20px' }}
                      >
                        {isFavorite(team._id) ? '❤️' : '🤍'}
                      </button>
                    )}
                  </div>
                  <h3 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '8px' }}>
                    <Link to={`/teams/${team._id}`}>{team.name}</Link>
                  </h3>
                  <div style={{ fontSize: '14px', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '4px', marginBottom: '20px' }}>
                    <span>🛠️ <strong>Chassis:</strong> {team.chassis || 'N/A'}</span>
                    <span>🔌 <strong>Engine:</strong> {team.engine || 'N/A'}</span>
                    <span>📍 <strong>HQ:</strong> {team.hq || 'N/A'}</span>
                  </div>
                  <div className="driver-stats-summary" style={{ borderTop: '1px solid var(--border-color)' }}>
                    <div className="stat-box">
                      <span className="stat-value">{team.points}</span>
                      <span className="stat-label">Points</span>
                    </div>
                    <div className="stat-box">
                      <span className="stat-value">{team.wins}</span>
                      <span className="stat-label">Wins</span>
                    </div>
                    <div className="stat-box">
                      <span className="stat-value">{team.championships}</span>
                      <span className="stat-label">Titles</span>
                    </div>
                  </div>
                </div>
                <div className="card-footer">
                  <Link to={`/teams/${team._id}`} className="card-link">
                    Constructor Details &rarr;
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
