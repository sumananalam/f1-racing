import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user, favorites, updateProfile, toggleDriverFavorite, toggleTeamFavorite, loading } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (newPassword && newPassword.length < 6) {
      setErrorMsg('New password must be at least 6 characters');
      return;
    }

    if (newPassword && !currentPassword) {
      setErrorMsg('Please enter your current password to set a new one');
      return;
    }

    const res = await updateProfile({
      name,
      email,
      currentPassword: newPassword ? currentPassword : undefined,
      newPassword: newPassword ? newPassword : undefined
    });

    if (res.success) {
      setSuccessMsg('Profile details updated successfully!');
      setCurrentPassword('');
      setNewPassword('');
    } else {
      setErrorMsg(res.message || 'Profile update failed');
    }
  };

  return (
    <div className="container animate-fade-in" style={{ paddingTop: '120px', paddingBottom: '80px' }}>
      <div className="profile-header" style={{ borderLeft: '8px solid var(--red-f1)' }}>
        <div style={{ padding: '0 40px' }}>
          <span style={{ fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', color: 'var(--red-f1)', letterSpacing: '0.1em' }}>
            F1 Fan Club Member
          </span>
          <h1 style={{ fontSize: '42px', textTransform: 'uppercase', marginTop: '4px' }}>Welcome, {user?.name}!</h1>
          <p style={{ fontSize: '16px', opacity: 0.8, marginTop: '8px' }}>
            Member Access Level: <strong style={{ textTransform: 'uppercase', color: 'var(--red-f1)' }}>{user?.role}</strong>
          </p>
        </div>
        <div className="hero-bg-decor" style={{ fontSize: '180px', right: '40px', bottom: '-40px' }}>FAN</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', lgDirection: 'row', gridTemplateRows: 'auto', gap: '40px', gridTemplateColumns: '1fr 2fr' }}>
        
        {/* Account settings panel */}
        <div>
          <div className="card" style={{ padding: '28px' }}>
            <h3 style={{ textTransform: 'uppercase', marginBottom: '24px', fontSize: '18px', borderBottom: '2px solid var(--border-color)', paddingBottom: '8px' }}>
              Account Settings
            </h3>
            <form onSubmit={handleUpdateProfile}>
              {errorMsg && (
                <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', borderLeft: '4px solid var(--color-error)', padding: '10px', borderRadius: '4px', fontSize: '13px', color: 'var(--color-error)', marginBottom: '16px', fontWeight: '600' }}>
                  ⚠️ {errorMsg}
                </div>
              )}
              {successMsg && (
                <div style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)', borderLeft: '4px solid var(--color-success)', padding: '10px', borderRadius: '4px', fontSize: '13px', color: 'var(--color-success)', marginBottom: '16px', fontWeight: '600' }}>
                  ✅ {successMsg}
                </div>
              )}

              <div className="form-group" style={{ marginBottom: '16px' }}>
                <label className="form-label">Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group" style={{ marginBottom: '16px' }}>
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div style={{ margin: '24px 0 16px 0', borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: '600', textTransform: 'uppercase' }}>Change Password (Optional)</span>
              </div>

              <div className="form-group" style={{ marginBottom: '16px' }}>
                <label className="form-label">Current Password</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Enter current password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                />
              </div>

              <div className="form-group" style={{ marginBottom: '24px' }}>
                <label className="form-label">New Password</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Enter new password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
                {loading ? 'Saving Changes...' : 'Save Settings'}
              </button>
            </form>
          </div>
        </div>

        {/* Favorites list */}
        <div>
          <div className="favorite-section" style={{ marginTop: 0 }}>
            <h2 className="favorite-title">
              🏎️ Favorite Drivers ({favorites.drivers.length})
            </h2>

            {favorites.drivers.length === 0 ? (
              <div style={{ backgroundColor: 'var(--bg-card)', border: '1px dashed var(--border-color)', borderRadius: 'var(--border-radius)', padding: '30px', textAlign: 'center', color: 'var(--text-muted)', marginBottom: '40px' }}>
                <p>No favorite drivers added yet. Visit the <Link to="/drivers" style={{ color: 'var(--red-f1)', fontWeight: '600' }}>Drivers page</Link> to add some!</p>
              </div>
            ) : (
              <div className="cards-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', marginBottom: '40px' }}>
                {favorites.drivers.map(driver => (
                  <div key={driver._id} className="card" style={{ borderTop: `4px solid ${driver.team?.color || 'var(--border-color)'}` }}>
                    <div style={{ padding: '20px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                        <span className="driver-number" style={{ fontSize: '11px', padding: '2px 6px' }}>#{driver.number}</span>
                        <button 
                          onClick={() => toggleDriverFavorite(driver._id)} 
                          style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px' }}
                        >
                          ❤️
                        </button>
                      </div>
                      <h4 style={{ fontSize: '18px', fontWeight: '700' }}>
                        <Link to={`/drivers/${driver._id}`}>{driver.name}</Link>
                      </h4>
                      <p style={{ color: 'var(--text-muted)', fontSize: '13px', marginTop: '2px' }}>
                        {driver.team?.name || 'Independent'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <h2 className="favorite-title">
              🛠️ Favorite Constructors ({favorites.teams.length})
            </h2>

            {favorites.teams.length === 0 ? (
              <div style={{ backgroundColor: 'var(--bg-card)', border: '1px dashed var(--border-color)', borderRadius: 'var(--border-radius)', padding: '30px', textAlign: 'center', color: 'var(--text-muted)' }}>
                <p>No favorite constructors added yet. Visit the <Link to="/teams" style={{ color: 'var(--red-f1)', fontWeight: '600' }}>Constructors page</Link> to add some!</p>
              </div>
            ) : (
              <div className="cards-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))' }}>
                {favorites.teams.map(team => (
                  <div key={team._id} className="card" style={{ borderTop: `4px solid ${team.color || 'var(--border-color)'}` }}>
                    <div style={{ padding: '20px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                        <span style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: '600' }}>Constructor</span>
                        <button 
                          onClick={() => toggleTeamFavorite(team._id)} 
                          style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px' }}
                        >
                          ❤️
                        </button>
                      </div>
                      <h4 style={{ fontSize: '18px', fontWeight: '700' }}>
                        <Link to={`/teams/${team._id}`}>{team.name}</Link>
                      </h4>
                      <p style={{ color: 'var(--text-muted)', fontSize: '13px', marginTop: '2px' }}>
                        Engine: {team.engine || 'N/A'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
