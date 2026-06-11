import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Spinner from '../components/Spinner';

const API_URL = 'http://localhost:5000/api';

export default function AdminDashboard() {
  const { user, showAlert } = useAuth();
  const [activeTab, setActiveTab] = useState('drivers'); // 'drivers', 'teams', 'races', 'news'
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  // Collection lists
  const [drivers, setDrivers] = useState([]);
  const [teams, setTeams] = useState([]);
  const [races, setRaces] = useState([]);
  const [news, setNews] = useState([]);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('add'); // 'add' or 'edit'
  const [editingId, setEditingId] = useState(null);

  // Form State
  const [formData, setFormData] = useState({});

  useEffect(() => {
    fetchStats();
    fetchAllData();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await fetch(`${API_URL}/admin/stats`, {
        headers: { 'Authorization': `Bearer ${user.token}` }
      });
      const data = await res.json();
      if (data.success) {
        setStats(data.stats);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const fetchAllData = async () => {
    setLoading(true);
    try {
      const [driversRes, teamsRes, racesRes, newsRes] = await Promise.all([
        fetch(`${API_URL}/drivers`),
        fetch(`${API_URL}/teams`),
        fetch(`${API_URL}/races`),
        fetch(`${API_URL}/news`)
      ]);

      const [dData, tData, rData, nData] = await Promise.all([
        driversRes.json(),
        teamsRes.json(),
        racesRes.json(),
        newsRes.json()
      ]);

      if (dData.success) setDrivers(dData.data);
      if (tData.success) setTeams(tData.data);
      if (rData.success) setRaces(rData.data);
      if (nData.success) setNews(nData.data);

    } catch (err) {
      console.error(err);
      showAlert('Error fetching database collections', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (collection, id) => {
    if (!window.confirm(`Are you sure you want to delete this item?`)) return;
    try {
      const res = await fetch(`${API_URL}/${collection}/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${user.token}` }
      });
      const data = await res.json();
      if (data.success) {
        showAlert('Item deleted successfully', 'success');
        fetchAllData();
        fetchStats();
      } else {
        showAlert(data.message || 'Deletion failed', 'error');
      }
    } catch (err) {
      console.error(err);
      showAlert('Connection error during deletion', 'error');
    }
  };

  const openAddModal = () => {
    setModalMode('add');
    setEditingId(null);
    
    // Set default form values
    if (activeTab === 'drivers') {
      setFormData({ name: '', number: '', code: '', nationality: '', dob: '', bio: '', points: 0, wins: 0, podiums: 0, championships: 0, team: teams[0]?._id || '', image: '' });
    } else if (activeTab === 'teams') {
      setFormData({ name: '', principal: '', chassis: '', engine: '', hq: '', points: 0, wins: 0, championships: 0, color: '#e10600', image: '' });
    } else if (activeTab === 'races') {
      setFormData({ round: '', name: '', circuit: '', location: '', date: '', laps: '', length: '', distance: '', lapRecord: '', description: '', status: 'Upcoming', winner: '' });
    } else if (activeTab === 'news') {
      setFormData({ title: '', content: '', summary: '', author: 'F1 Editorial', image: '' });
    }
    setIsModalOpen(true);
  };

  const openEditModal = (item) => {
    setModalMode('edit');
    setEditingId(item._id);
    
    // Copy item values to form
    const formVals = { ...item };
    if (activeTab === 'drivers') {
      formVals.team = item.team?._id || item.team || '';
      if (item.dob) formVals.dob = new Date(item.dob).toISOString().split('T')[0];
    } else if (activeTab === 'races') {
      formVals.winner = item.winner?._id || item.winner || '';
      if (item.date) formVals.date = new Date(item.date).toISOString().split('T')[0];
    }
    setFormData(formVals);
    setIsModalOpen(true);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const method = modalMode === 'add' ? 'POST' : 'PUT';
    const url = modalMode === 'add' 
      ? `${API_URL}/${activeTab}` 
      : `${API_URL}/${activeTab}/${editingId}`;

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (data.success) {
        showAlert(modalMode === 'add' ? 'Created record successfully' : 'Updated record successfully', 'success');
        setIsModalOpen(false);
        fetchAllData();
        fetchStats();
      } else {
        showAlert(data.message || 'Operation failed', 'error');
      }
    } catch (err) {
      console.error(err);
      showAlert('Server submission error', 'error');
    }
  };

  const handleInputChange = (field, val) => {
    setFormData(prev => ({ ...prev, [field]: val }));
  };

  if (loading && !stats) return <Spinner />;

  return (
    <div className="container animate-fade-in" style={{ paddingTop: '120px', paddingBottom: '80px' }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <span style={{ color: 'var(--red-f1)', fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Control Room</span>
        <h1 style={{ fontSize: '42px', textTransform: 'uppercase', marginBottom: '16px' }}>Admin Dashboard</h1>
      </div>

      {/* Database Statistics Widgets */}
      {stats && (
        <div className="dashboard-grid">
          <div className="stat-card">
            <span className="stat-card-value">{stats.users}</span>
            <span className="stat-label">Total Users</span>
          </div>
          <div className="stat-card">
            <span className="stat-card-value">{stats.drivers}</span>
            <span className="stat-label">Active Drivers</span>
          </div>
          <div className="stat-card">
            <span className="stat-card-value">{stats.teams}</span>
            <span className="stat-label">Constructors</span>
          </div>
          <div className="stat-card">
            <span className="stat-card-value">{stats.races}</span>
            <span className="stat-label">Race Rounds</span>
          </div>
          <div className="stat-card">
            <span className="stat-card-value">{stats.news}</span>
            <span className="stat-label">News Stories</span>
          </div>
        </div>
      )}

      {/* Tabs Selector */}
      <div style={{ display: 'flex', borderBottom: '2px solid var(--border-color)', marginBottom: '32px', gap: '8px', overflowX: 'auto' }}>
        {['drivers', 'teams', 'races', 'news'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '12px 24px',
              fontWeight: '700',
              textTransform: 'uppercase',
              fontSize: '14px',
              background: 'none',
              border: 'none',
              borderBottom: activeTab === tab ? '4px solid var(--red-f1)' : '4px solid transparent',
              color: activeTab === tab ? 'var(--red-f1)' : 'var(--text-muted)',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* CRUD Controls Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2 style={{ textTransform: 'uppercase', fontSize: '24px' }}>Manage {activeTab}</h2>
        <button onClick={openAddModal} className="btn btn-primary btn-sm">
          ➕ Add New {activeTab.slice(0, -1)}
        </button>
      </div>

      {loading ? (
        <Spinner />
      ) : (
        /* CRUD LISTING TABLES */
        <div className="table-responsive">
          <table className="f1-table">
            <thead>
              {activeTab === 'drivers' && (
                <tr>
                  <th>No.</th>
                  <th>Driver Name</th>
                  <th>Code</th>
                  <th>Nationality</th>
                  <th>Points</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              )}
              {activeTab === 'teams' && (
                <tr>
                  <th>Constructor Name</th>
                  <th>Principal</th>
                  <th>Engine</th>
                  <th>Points</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              )}
              {activeTab === 'races' && (
                <tr>
                  <th>Round</th>
                  <th>GP Name</th>
                  <th>Circuit</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              )}
              {activeTab === 'news' && (
                <tr>
                  <th>News Title</th>
                  <th>Author</th>
                  <th>Date</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              )}
            </thead>
            <tbody>
              {activeTab === 'drivers' && drivers.map(driver => (
                <tr key={driver._id}>
                  <td style={{ fontWeight: '800' }}>#{driver.number}</td>
                  <td style={{ fontWeight: '700' }}>{driver.name}</td>
                  <td>{driver.code}</td>
                  <td>{driver.nationality}</td>
                  <td style={{ fontWeight: '700', color: 'var(--red-f1)' }}>{driver.points}</td>
                  <td style={{ textAlign: 'right' }}>
                    <button onClick={() => openEditModal(driver)} className="btn btn-secondary btn-sm" style={{ marginRight: '8px' }}>✏️ Edit</button>
                    <button onClick={() => handleDelete('drivers', driver._id)} className="btn btn-danger btn-sm">🗑️ Delete</button>
                  </td>
                </tr>
              ))}

              {activeTab === 'teams' && teams.map(team => (
                <tr key={team._id}>
                  <td style={{ fontWeight: '700', borderLeft: `4px solid ${team.color}` }}>{team.name}</td>
                  <td>{team.principal}</td>
                  <td>{team.engine}</td>
                  <td style={{ fontWeight: '700' }}>{team.points}</td>
                  <td style={{ textAlign: 'right' }}>
                    <button onClick={() => openEditModal(team)} className="btn btn-secondary btn-sm" style={{ marginRight: '8px' }}>✏️ Edit</button>
                    <button onClick={() => handleDelete('teams', team._id)} className="btn btn-danger btn-sm">🗑️ Delete</button>
                  </td>
                </tr>
              ))}

              {activeTab === 'races' && races.map(race => (
                <tr key={race._id}>
                  <td style={{ fontWeight: '800' }}>Round {race.round}</td>
                  <td style={{ fontWeight: '700' }}>{race.name}</td>
                  <td>{race.circuit}</td>
                  <td>{new Date(race.date).toLocaleDateString()}</td>
                  <td style={{ fontWeight: '600', color: race.status === 'Completed' ? 'var(--text-muted)' : 'var(--red-f1)' }}>{race.status}</td>
                  <td style={{ textAlign: 'right' }}>
                    <button onClick={() => openEditModal(race)} className="btn btn-secondary btn-sm" style={{ marginRight: '8px' }}>✏️ Edit</button>
                    <button onClick={() => handleDelete('races', race._id)} className="btn btn-danger btn-sm">🗑️ Delete</button>
                  </td>
                </tr>
              ))}

              {activeTab === 'news' && news.map(art => (
                <tr key={art._id}>
                  <td style={{ fontWeight: '700', maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{art.title}</td>
                  <td>{art.author}</td>
                  <td>{new Date(art.publishedAt).toLocaleDateString()}</td>
                  <td style={{ textAlign: 'right' }}>
                    <button onClick={() => openEditModal(art)} className="btn btn-secondary btn-sm" style={{ marginRight: '8px' }}>✏️ Edit</button>
                    <button onClick={() => handleDelete('news', art._id)} className="btn btn-danger btn-sm">🗑️ Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* --- FORM MODAL --- */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3 style={{ textTransform: 'uppercase', fontSize: '20px' }}>
                {modalMode === 'add' ? '➕ Add New' : '✏️ Edit'} {activeTab.slice(0, -1)}
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)} 
                style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '24px' }}
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleFormSubmit}>
              {/* --- DRIVER FORM FIELDS --- */}
              {activeTab === 'drivers' && (
                <>
                  <div className="form-group">
                    <label className="form-label">Driver Name</label>
                    <input type="text" className="form-control" required value={formData.name || ''} onChange={(e) => handleInputChange('name', e.target.value)} />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div className="form-group">
                      <label className="form-label">Number</label>
                      <input type="number" className="form-control" required value={formData.number || ''} onChange={(e) => handleInputChange('number', e.target.value)} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Code (e.g. HAM)</label>
                      <input type="text" className="form-control" required maxLength="3" value={formData.code || ''} onChange={(e) => handleInputChange('code', e.target.value.toUpperCase())} />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Constructor Team</label>
                    <select className="form-control" required value={formData.team || ''} onChange={(e) => handleInputChange('team', e.target.value)}>
                      <option value="">Select Constructor</option>
                      {teams.map(t => <option key={t._id} value={t._id}>{t.name}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Nationality</label>
                    <input type="text" className="form-control" value={formData.nationality || ''} onChange={(e) => handleInputChange('nationality', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Date of Birth</label>
                    <input type="date" className="form-control" value={formData.dob || ''} onChange={(e) => handleInputChange('dob', e.target.value)} />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
                    <div className="form-group">
                      <label className="form-label">Points</label>
                      <input type="number" className="form-control" value={formData.points || 0} onChange={(e) => handleInputChange('points', parseInt(e.target.value))} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Wins</label>
                      <input type="number" className="form-control" value={formData.wins || 0} onChange={(e) => handleInputChange('wins', parseInt(e.target.value))} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Podiums</label>
                      <input type="number" className="form-control" value={formData.podiums || 0} onChange={(e) => handleInputChange('podiums', parseInt(e.target.value))} />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">World Championships</label>
                    <input type="number" className="form-control" value={formData.championships || 0} onChange={(e) => handleInputChange('championships', parseInt(e.target.value))} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Driver Biography</label>
                    <textarea className="form-control" rows="3" value={formData.bio || ''} onChange={(e) => handleInputChange('bio', e.target.value)}></textarea>
                  </div>
                </>
              )}

              {/* --- TEAM FORM FIELDS --- */}
              {activeTab === 'teams' && (
                <>
                  <div className="form-group">
                    <label className="form-label">Constructor Name</label>
                    <input type="text" className="form-control" required value={formData.name || ''} onChange={(e) => handleInputChange('name', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Team Principal</label>
                    <input type="text" className="form-control" required value={formData.principal || ''} onChange={(e) => handleInputChange('principal', e.target.value)} />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div className="form-group">
                      <label className="form-label">Chassis Model</label>
                      <input type="text" className="form-control" value={formData.chassis || ''} onChange={(e) => handleInputChange('chassis', e.target.value)} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Engine Supplier</label>
                      <input type="text" className="form-control" value={formData.engine || ''} onChange={(e) => handleInputChange('engine', e.target.value)} />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Headquarters Location</label>
                    <input type="text" className="form-control" value={formData.hq || ''} onChange={(e) => handleInputChange('hq', e.target.value)} />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
                    <div className="form-group">
                      <label className="form-label">Points</label>
                      <input type="number" className="form-control" value={formData.points || 0} onChange={(e) => handleInputChange('points', parseInt(e.target.value))} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Wins</label>
                      <input type="number" className="form-control" value={formData.wins || 0} onChange={(e) => handleInputChange('wins', parseInt(e.target.value))} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Titles</label>
                      <input type="number" className="form-control" value={formData.championships || 0} onChange={(e) => handleInputChange('championships', parseInt(e.target.value))} />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Branding Color (Hex)</label>
                    <input type="color" className="form-control" style={{ height: '45px', padding: '2px' }} value={formData.color || '#e10600'} onChange={(e) => handleInputChange('color', e.target.value)} />
                  </div>
                </>
              )}

              {/* --- RACE FORM FIELDS --- */}
              {activeTab === 'races' && (
                <>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', gap: '16px' }}>
                    <div className="form-group">
                      <label className="form-label">Round</label>
                      <input type="number" className="form-control" required value={formData.round || ''} onChange={(e) => handleInputChange('round', parseInt(e.target.value))} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Grand Prix Name</label>
                      <input type="text" className="form-control" required value={formData.name || ''} onChange={(e) => handleInputChange('name', e.target.value)} />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Circuit Name</label>
                    <input type="text" className="form-control" required value={formData.circuit || ''} onChange={(e) => handleInputChange('circuit', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Location (City, Country)</label>
                    <input type="text" className="form-control" required value={formData.location || ''} onChange={(e) => handleInputChange('location', e.target.value)} />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div className="form-group">
                      <label className="form-label">Race Date</label>
                      <input type="date" className="form-control" required value={formData.date || ''} onChange={(e) => handleInputChange('date', e.target.value)} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Laps</label>
                      <input type="number" className="form-control" value={formData.laps || ''} onChange={(e) => handleInputChange('laps', parseInt(e.target.value))} />
                    </div>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div className="form-group">
                      <label className="form-label">Lap Length (e.g. 5.41 km)</label>
                      <input type="text" className="form-control" value={formData.length || ''} onChange={(e) => handleInputChange('length', e.target.value)} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Total Distance</label>
                      <input type="text" className="form-control" value={formData.distance || ''} onChange={(e) => handleInputChange('distance', e.target.value)} />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Lap Record</label>
                    <input type="text" className="form-control" value={formData.lapRecord || ''} onChange={(e) => handleInputChange('lapRecord', e.target.value)} />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div className="form-group">
                      <label className="form-label">Event Status</label>
                      <select className="form-control" value={formData.status || 'Upcoming'} onChange={(e) => handleInputChange('status', e.target.value)}>
                        <option value="Upcoming">Upcoming</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Winning Driver</label>
                      <select className="form-control" value={formData.winner || ''} onChange={(e) => handleInputChange('winner', e.target.value)}>
                        <option value="">No Winner (Upcoming / None)</option>
                        {drivers.map(d => <option key={d._id} value={d._id}>{d.name} ({d.code})</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">GP Description</label>
                    <textarea className="form-control" rows="3" value={formData.description || ''} onChange={(e) => handleInputChange('description', e.target.value)}></textarea>
                  </div>
                </>
              )}

              {/* --- NEWS FORM FIELDS --- */}
              {activeTab === 'news' && (
                <>
                  <div className="form-group">
                    <label className="form-label">News Title</label>
                    <input type="text" className="form-control" required value={formData.title || ''} onChange={(e) => handleInputChange('title', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Author</label>
                    <input type="text" className="form-control" required value={formData.author || ''} onChange={(e) => handleInputChange('author', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Short Summary</label>
                    <input type="text" className="form-control" value={formData.summary || ''} onChange={(e) => handleInputChange('summary', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Full Content</label>
                    <textarea className="form-control" rows="6" required value={formData.content || ''} onChange={(e) => handleInputChange('content', e.target.value)}></textarea>
                  </div>
                </>
              )}

              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '16px' }}>
                Save Database Record
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
