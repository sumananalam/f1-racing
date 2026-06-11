import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar-glass">
      <div className="container navbar-container">
        <Link to="/" className="logo-f1">
          Formula <span className="logo-accent">1</span>
        </Link>

        <ul className="nav-links">
          <li>
            <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/drivers" className={`nav-link ${isActive('/drivers') ? 'active' : ''}`}>
              Drivers
            </Link>
          </li>
          <li>
            <Link to="/teams" className={`nav-link ${isActive('/teams') ? 'active' : ''}`}>
              Constructors
            </Link>
          </li>
          <li>
            <Link to="/calendar" className={`nav-link ${isActive('/calendar') ? 'active' : ''}`}>
              Calendar
            </Link>
          </li>
          <li>
            <Link to="/news" className={`nav-link ${isActive('/news') ? 'active' : ''}`}>
              News
            </Link>
          </li>
          {user && user.role === 'admin' && (
            <li>
              <Link to="/admin" className={`nav-link ${isActive('/admin') ? 'active' : ''}`}>
                Admin Portal
              </Link>
            </li>
          )}
        </ul>

        <div className="nav-buttons">
          {/* Light/Dark Toggle Button */}
          <button onClick={toggleTheme} className="btn-icon" title="Toggle Theme">
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>

          {user ? (
            <>
              <Link to="/profile" className="btn btn-secondary btn-sm">
                Dashboard
              </Link>
              <button onClick={logout} className="btn btn-primary btn-sm">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-secondary btn-sm">
                Log In
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
