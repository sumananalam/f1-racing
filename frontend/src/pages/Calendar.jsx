import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import Spinner from '../components/Spinner';

const API_URL = 'http://localhost:5000/api';

export default function Calendar() {
  const [races, setRaces] = useState([]);
  const [filteredRaces, setFilteredRaces] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCalendar();
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredRaces(races);
    } else {
      const filtered = races.filter(rc => 
        rc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        rc.circuit.toLowerCase().includes(searchQuery.toLowerCase()) ||
        rc.location.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredRaces(filtered);
    }
  }, [searchQuery, races]);

  const fetchCalendar = async () => {
    try {
      const res = await fetch(`${API_URL}/races`);
      const data = await res.json();
      if (data.success) {
        setRaces(data.data);
        setFilteredRaces(data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Spinner />;

  return (
    <div className="container animate-fade-in" style={{ paddingTop: '120px', paddingBottom: '80px' }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <span style={{ color: 'var(--red-f1)', fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.1em' }}>2026 Schedule</span>
        <h1 style={{ fontSize: '42px', textTransform: 'uppercase', marginBottom: '16px' }}>Race Calendar</h1>
      </div>

      <SearchBar value={searchQuery} onChange={setSearchQuery} placeholder="Search grand prix name, circuit, or country..." />

      {filteredRaces.length === 0 ? (
        <div style={{ textAlign: 'center', margin: '80px 0', color: 'var(--text-muted)' }}>
          <h3>No races found matching your search.</h3>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {filteredRaces.map((race) => {
            const isCompleted = race.status === 'Completed';
            return (
              <div 
                key={race._id} 
                className="card animate-fade-in" 
                style={{ 
                  flexDirection: 'row', 
                  flexWrap: 'wrap',
                  padding: '24px', 
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '20px',
                  borderLeft: isCompleted ? '5px solid var(--border-color)' : '5px solid var(--red-f1)'
                }}
              >
                <div style={{ flex: '1 1 200px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                    <span style={{
                      backgroundColor: 'var(--table-header)',
                      border: '1px solid var(--border-color)',
                      padding: '2px 8px',
                      borderRadius: '4px',
                      fontWeight: '800',
                      fontSize: '12px'
                    }}>
                      ROUND {race.round}
                    </span>
                    <span style={{
                      backgroundColor: isCompleted ? 'transparent' : 'rgba(225,6,0,0.1)',
                      color: isCompleted ? 'var(--text-muted)' : 'var(--red-f1)',
                      padding: '2px 8px',
                      borderRadius: '4px',
                      fontWeight: '700',
                      fontSize: '11px',
                      textTransform: 'uppercase'
                    }}>
                      {race.status}
                    </span>
                  </div>
                  <h3 style={{ fontSize: '22px', fontWeight: '700', textTransform: 'uppercase' }}>{race.name}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginTop: '4px' }}>
                    📍 {race.location}
                  </p>
                </div>

                <div style={{ flex: '1 1 250px' }}>
                  <span style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: '600' }}>Circuit Information</span>
                  <p style={{ fontWeight: '600', fontSize: '15px' }}>{race.circuit}</p>
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                    📅 {new Date(race.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                  </p>
                </div>

                <div style={{ flex: '1 1 200px' }}>
                  {isCompleted && race.winner ? (
                    <div>
                      <span style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: '700' }}>🏆 Winner</span>
                      <p style={{ fontWeight: '700' }}>
                        <Link to={`/drivers/${race.winner._id}`} style={{ color: 'var(--red-f1)' }}>
                          🏁 {race.winner.name} ({race.winner.code})
                        </Link>
                      </p>
                    </div>
                  ) : (
                    <span style={{ color: 'var(--text-muted)', fontSize: '14px', fontStyle: 'italic' }}>
                      Event has not run yet
                    </span>
                  )}
                </div>

                <div style={{ display: 'flex', gap: '12px' }}>
                  <Link to={`/circuit/${race._id}`} className="btn btn-secondary btn-sm">
                    📐 Circuit Details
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
