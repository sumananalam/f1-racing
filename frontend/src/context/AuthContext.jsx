import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

const API_URL = 'http://localhost:5000/api';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('f1-user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [favorites, setFavorites] = useState({ drivers: [], teams: [] });
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState(null);

  // Auto-fetch profile and favorites list when user is logged in
  useEffect(() => {
    if (user) {
      fetchProfile();
    } else {
      setFavorites({ drivers: [], teams: [] });
    }
  }, [user]);

  // Helper to show automated alert toast
  const showAlert = (message, type = 'info') => {
    setAlert({ message, type });
    setTimeout(() => {
      setAlert(null);
    }, 4000);
  };

  // Fetch full user profile and favorites
  const fetchProfile = async () => {
    if (!user) return;
    try {
      const res = await fetch(`${API_URL}/auth/profile`, {
        headers: {
          'Authorization': `Bearer ${user.token}`
        }
      });
      const data = await res.json();
      if (data.success) {
        setFavorites({
          drivers: data.favorites.drivers || [],
          teams: data.favorites.teams || []
        });
      }
    } catch (err) {
      console.error('Error fetching profile:', err);
    }
  };

  // Login handler
  const login = async (email, password) => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      setLoading(false);
      
      if (data.success) {
        const userData = {
          token: data.token,
          id: data._id,
          name: data.name,
          email: data.email,
          role: data.role
        };
        setUser(userData);
        localStorage.setItem('f1-user', JSON.stringify(userData));
        showAlert('Logged in successfully!', 'success');
        return { success: true };
      } else {
        showAlert(data.message || 'Login failed', 'error');
        return { success: false, message: data.message };
      }
    } catch (err) {
      setLoading(false);
      showAlert('Server error connecting to backend', 'error');
      return { success: false, message: 'Server error connection' };
    }
  };

  // Register handler
  const register = async (name, email, password) => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });
      const data = await res.json();
      setLoading(false);

      if (data.success) {
        const userData = {
          token: data.token,
          id: data._id,
          name: data.name,
          email: data.email,
          role: data.role
        };
        setUser(userData);
        localStorage.setItem('f1-user', JSON.stringify(userData));
        showAlert('Registered successfully!', 'success');
        return { success: true };
      } else {
        showAlert(data.message || 'Registration failed', 'error');
        return { success: false, message: data.message };
      }
    } catch (err) {
      setLoading(false);
      showAlert('Server error connecting to backend', 'error');
      return { success: false, message: 'Server error connection' };
    }
  };

  // Logout handler
  const logout = () => {
    setUser(null);
    setFavorites({ drivers: [], teams: [] });
    localStorage.removeItem('f1-user');
    showAlert('Logged out successfully', 'info');
  };

  // Update profile
  const updateProfile = async (profileData) => {
    if (!user) return { success: false };
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/auth/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify(profileData)
      });
      const data = await res.json();
      setLoading(false);

      if (data.success) {
        const userData = {
          ...user,
          name: data.name,
          email: data.email,
          token: data.token
        };
        setUser(userData);
        localStorage.setItem('f1-user', JSON.stringify(userData));
        showAlert('Profile updated successfully!', 'success');
        return { success: true };
      } else {
        showAlert(data.message || 'Profile update failed', 'error');
        return { success: false, message: data.message };
      }
    } catch (err) {
      setLoading(false);
      showAlert('Server connection error', 'error');
      return { success: false, message: 'Server error' };
    }
  };

  // Toggle Driver Favorite
  const toggleDriverFavorite = async (driverId) => {
    if (!user) {
      showAlert('Please log in to add favorites', 'warning');
      return;
    }
    const isFav = favorites.drivers.some(d => d._id === driverId);
    const method = isFav ? 'DELETE' : 'POST';
    try {
      const res = await fetch(`${API_URL}/favorites/drivers/${driverId}`, {
        method,
        headers: {
          'Authorization': `Bearer ${user.token}`
        }
      });
      const data = await res.json();
      if (data.success) {
        showAlert(isFav ? 'Driver removed from favorites' : 'Driver added to favorites', 'success');
        fetchProfile(); // Refresh populated favorite lists
      } else {
        showAlert(data.message || 'Action failed', 'error');
      }
    } catch (err) {
      console.error(err);
      showAlert('Connection error', 'error');
    }
  };

  // Toggle Team Favorite
  const toggleTeamFavorite = async (teamId) => {
    if (!user) {
      showAlert('Please log in to add favorites', 'warning');
      return;
    }
    const isFav = favorites.teams.some(t => t._id === teamId);
    const method = isFav ? 'DELETE' : 'POST';
    try {
      const res = await fetch(`${API_URL}/favorites/teams/${teamId}`, {
        method,
        headers: {
          'Authorization': `Bearer ${user.token}`
        }
      });
      const data = await res.json();
      if (data.success) {
        showAlert(isFav ? 'Team removed from favorites' : 'Team added to favorites', 'success');
        fetchProfile(); // Refresh
      } else {
        showAlert(data.message || 'Action failed', 'error');
      }
    } catch (err) {
      console.error(err);
      showAlert('Connection error', 'error');
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      favorites,
      loading,
      alert,
      setAlert,
      login,
      register,
      logout,
      updateProfile,
      toggleDriverFavorite,
      toggleTeamFavorite,
      showAlert
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
