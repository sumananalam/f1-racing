import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Hero() {
  const { user } = useAuth();

  return (
    <header className="hero">
      <div className="container">
        <div className="hero-content animate-fade-in">
          <span className="hero-subtitle">FIA Formula 1 World Championship</span>
          <h1 className="hero-title">
            FEEL THE SPEED OF <span>FORMULA 1</span>
          </h1>
          <p className="hero-desc">
            Track driver standings, constructor performance, Grand Prix calendar schedules, circuit specs, and latest racing news. Save your favorites to construct your own custom fan dashboard!
          </p>
          <div className="hero-buttons">
            <Link to="/drivers" className="btn btn-primary">
              View Standings
            </Link>
            {!user && (
              <Link to="/register" className="btn btn-secondary">
                Join Fan Club
              </Link>
            )}
          </div>
        </div>
      </div>
      <div className="hero-bg-decor">F1</div>
    </header>
  );
}
