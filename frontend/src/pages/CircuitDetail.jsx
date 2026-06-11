import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Spinner from '../components/Spinner';

const API_URL = 'http://localhost:5000/api';

export default function CircuitDetail() {
  const { id } = useParams();
  const [race, setRace] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRace = async () => {
      try {
        const res = await fetch(`${API_URL}/races/${id}`);
        const data = await res.json();
        if (data.success) {
          setRace(data.data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchRace();
  }, [id]);

  if (loading) return <Spinner />;

  if (!race) {
    return (
      <div className="container" style={{ paddingTop: '120px', textAlign: 'center' }}>
        <h2>Grand Prix Circuit Not Found</h2>
        <Link to="/calendar" className="btn btn-primary" style={{ marginTop: '20px' }}>
          Back to Calendar
        </Link>
      </div>
    );
  }

  return (
    <div className="container animate-fade-in" style={{ paddingTop: '120px', paddingBottom: '80px' }}>
      <Link to="/calendar" className="btn btn-secondary" style={{ marginBottom: '32px' }}>
        &larr; Back to Calendar
      </Link>

      <div className="profile-header" style={{ borderLeft: '8px solid var(--red-f1)' }}>
        <div style={{ padding: '0 40px' }}>
          <span style={{ fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', color: 'var(--red-f1)', letterSpacing: '0.1em' }}>
            Round {race.round} Circuit Details
          </span>
          <h1 style={{ fontSize: '48px', textTransform: 'uppercase', lineHeight: '1', marginTop: '4px' }}>{race.circuit}</h1>
          <p style={{ fontSize: '18px', opacity: 0.8, marginTop: '8px' }}>
            📍 {race.location}
          </p>
        </div>
        <div className="hero-bg-decor" style={{ fontSize: '200px', right: '40px', bottom: '-40px' }}>GP</div>
      </div>

      <div className="circuit-card">
        {/* Racetrack Visual Graphic (SVG) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'center' }}>
          <h3 style={{ textTransform: 'uppercase', fontSize: '18px', width: '100%', borderBottom: '2px solid var(--border-color)', paddingBottom: '8px' }}>
            Track Layout
          </h3>
          <div style={{
            backgroundColor: 'var(--table-header)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--border-radius)',
            padding: '24px',
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '280px'
          }}>
            {/* Elegant Vector track representation */}
            <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%', stroke: 'var(--red-f1)', strokeWidth: '2.5', fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' }}>
              <path d="M 20,40 
                       C 20,20 40,10 60,10 
                       C 80,10 90,25 90,40 
                       C 90,55 75,60 65,55 
                       C 55,50 50,70 60,85 
                       C 70,100 45,95 30,90 
                       C 15,85 10,75 25,65 
                       C 40,55 20,60 20,40 Z" />
              {/* Start/Finish Line Indicator */}
              <circle cx="20" cy="40" r="3" fill="var(--text-main)" stroke="var(--bg-card)" strokeWidth="1" />
              <text x="25" y="38" fill="var(--text-main)" fontSize="4" fontWeight="800" fontStyle="italic" style={{ strokeWidth: '0', fill: 'var(--text-main)' }}>START/FINISH</text>
            </svg>
          </div>
          <span style={{ fontSize: '12px', color: 'var(--text-muted)', textAlign: 'center', fontStyle: 'italic' }}>
            *Graphic represents stylized layout configuration.
          </span>
        </div>

        {/* Racetrack Dimension details */}
        <div>
          <h3 style={{ textTransform: 'uppercase', marginBottom: '24px', fontSize: '18px', borderBottom: '2px solid var(--border-color)', paddingBottom: '8px' }}>
            Circuit Specifications
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '32px' }}>
            <div>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'block' }}>First Grand Prix</span>
              <span style={{ fontSize: '18px', fontWeight: '700' }}>{new Date(race.date).getFullYear()}</span>
            </div>
            <div>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'block' }}>Number of Laps</span>
              <span style={{ fontSize: '18px', fontWeight: '700' }}>{race.laps || 'N/A'}</span>
            </div>
            <div>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'block' }}>Circuit Length</span>
              <span style={{ fontSize: '18px', fontWeight: '700' }}>{race.length || 'N/A'}</span>
            </div>
            <div>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'block' }}>Race Distance</span>
              <span style={{ fontSize: '18px', fontWeight: '700' }}>{race.distance || 'N/A'}</span>
            </div>
          </div>

          <div style={{ 
            backgroundColor: 'var(--table-header)', 
            border: '1px solid var(--border-color)', 
            borderRadius: 'var(--border-radius)', 
            padding: '16px 20px',
            marginBottom: '24px'
          }}>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'block', fontWeight: '600' }}>⚡ Lap Record</span>
            <p style={{ fontSize: '16px', fontWeight: '700', color: 'var(--red-f1)', marginTop: '4px' }}>
              {race.lapRecord || 'No official lap record registered.'}
            </p>
          </div>

          <h4 style={{ fontSize: '15px', fontWeight: '700', textTransform: 'uppercase', marginBottom: '8px' }}>Circuit Overview</h4>
          <p style={{ fontSize: '15px', lineHeight: '1.7', color: 'var(--text-muted)' }}>
            {race.description || `${race.name} is a challenging racing track. Formula 1 cars test their downforce limits and brake limits around this venue, battling for ultimate victory.`}
          </p>
        </div>
      </div>
    </div>
  );
}
