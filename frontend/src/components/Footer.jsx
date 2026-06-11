import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{
      backgroundColor: 'var(--table-header)',
      borderTop: '1px solid var(--border-color)',
      padding: '40px 0',
      marginTop: 'auto',
      transition: 'background var(--transition-speed), border var(--transition-speed)'
    }}>
      <div className="container" style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '24px'
      }}>
        <div>
          <Link to="/" className="logo-f1" style={{ marginBottom: '8px', display: 'inline-flex' }}>
            Formula <span className="logo-accent">1</span>
          </Link>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
            The ultimate racing fan portal. Stay updated with standings, schedules, and team summaries.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '40px' }}>
          <div>
            <h4 style={{ fontSize: '14px', textTransform: 'uppercase', marginBottom: '12px', letterSpacing: '0.05em' }}>Explore</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px', color: 'var(--text-muted)' }}>
              <li><Link to="/drivers" style={{ hover: 'color: var(--red-f1)' }}>Drivers</Link></li>
              <li><Link to="/teams">Constructors</Link></li>
              <li><Link to="/calendar">Race Calendar</Link></li>
              <li><Link to="/news">Latest News</Link></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="container" style={{
        borderTop: '1px solid var(--border-color)',
        paddingTop: '20px',
        marginTop: '20px',
        fontSize: '12px',
        color: 'var(--text-muted)',
        textAlign: 'center'
      }}>
        &copy; {new Date().getFullYear()} Formula 1 Fan Hub. Built with React and Express.
      </div>
    </footer>
  );
}
