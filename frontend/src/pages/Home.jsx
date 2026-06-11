import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import Spinner from '../components/Spinner';

const API_URL = 'http://localhost:5000/api';

export default function Home() {
  const [news, setNews] = useState([]);
  const [topDrivers, setTopDrivers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const [newsRes, driversRes] = await Promise.all([
          fetch(`${API_URL}/news`),
          fetch(`${API_URL}/drivers`)
        ]);

        const newsData = await newsRes.json();
        const driversData = await driversRes.json();

        if (newsData.success) {
          setNews(newsData.data.slice(0, 3)); // Top 3 articles
        }
        if (driversData.success) {
          setTopDrivers(driversData.data.slice(0, 3)); // Top 3 standings
        }
      } catch (err) {
        console.error('Error loading home data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  if (loading) return <Spinner />;

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '80px' }}>
      <Hero />

      {/* Standings Overview Section */}
      <section className="section-padding container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <div>
            <span style={{ color: 'var(--red-f1)', fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Season Standing Previews</span>
            <h2 style={{ fontSize: '32px', textTransform: 'uppercase' }}>Championship Leaders</h2>
          </div>
          <Link to="/drivers" className="btn btn-secondary">
            View All Drivers
          </Link>
        </div>

        <div className="cards-grid">
          {topDrivers.map((driver, index) => (
            <div key={driver._id} className="card">
              <div className="card-driver-accent" style={{ backgroundColor: driver.team?.color || 'var(--border-color)' }}></div>
              <div className="card-driver-header">
                <span className="driver-rank">P{index + 1}</span>
                <span className="driver-number" style={{ borderLeft: `3px solid ${driver.team?.color || 'transparent'}` }}>#{driver.number}</span>
                <span className="driver-code-bg">{driver.code}</span>
              </div>
              <div className="card-driver-body">
                <h3 className="driver-name">{driver.name}</h3>
                <div className="driver-team">
                  <span className="team-dot" style={{ backgroundColor: driver.team?.color || 'var(--text-muted)' }}></span>
                  {driver.team?.name || 'Independent'}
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
      </section>

      {/* News Overview Section */}
      <section style={{ backgroundColor: 'var(--table-header)', padding: '80px 0', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
            <div>
              <span style={{ color: 'var(--red-f1)', fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Racing Bulletins</span>
              <h2 style={{ fontSize: '32px', textTransform: 'uppercase' }}>Latest F1 News</h2>
            </div>
            <Link to="/news" className="btn btn-secondary">
              Go To Newsroom
            </Link>
          </div>

          <div className="cards-grid">
            {news.map((article) => (
              <div key={article._id} className="card" style={{ height: '100%' }}>
                <div style={{ padding: '24px', flexGrow: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--text-muted)', marginBottom: '12px' }}>
                    <span>✍️ {article.author}</span>
                    <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
                  </div>
                  <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '12px', lineSpacing: '1.2' }}>{article.title}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '14px', WebkitLineClamp: 3, display: '-webkit-box', WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {article.summary || article.content}
                  </p>
                </div>
                <div className="card-footer">
                  <Link to={`/news/${article._id}`} className="card-link">
                    Read Article &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
