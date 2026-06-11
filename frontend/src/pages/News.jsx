import React, { useState, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import Spinner from '../components/Spinner';

const API_URL = 'http://localhost:5000/api';

export default function News() {
  const [articles, setArticles] = useState([]);
  const [filteredArticles, setFilteredArticles] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [activeArticle, setActiveArticle] = useState(null);

  useEffect(() => {
    fetchNews();
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredArticles(articles);
    } else {
      const filtered = articles.filter(art => 
        art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        art.content.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredArticles(filtered);
    }
  }, [searchQuery, articles]);

  const fetchNews = async () => {
    try {
      const res = await fetch(`${API_URL}/news`);
      const data = await res.json();
      if (data.success) {
        setArticles(data.data);
        setFilteredArticles(data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Spinner />;

  // Full article detail view
  if (activeArticle) {
    return (
      <div className="container animate-fade-in" style={{ paddingTop: '120px', paddingBottom: '80px' }}>
        <button onClick={() => setActiveArticle(null)} className="btn btn-secondary" style={{ marginBottom: '32px' }}>
          &larr; Back to Newsroom
        </button>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ display: 'flex', gap: '16px', fontSize: '14px', color: 'var(--text-muted)', marginBottom: '16px' }}>
            <span>👤 Author: {activeArticle.author}</span>
            <span>📅 Published: {new Date(activeArticle.publishedAt).toLocaleDateString()}</span>
          </div>
          <h1 style={{ fontSize: '42px', textTransform: 'uppercase', marginBottom: '24px', lineHeight: '1.1' }}>
            {activeArticle.title}
          </h1>
          <div style={{
            height: '4px',
            backgroundColor: 'var(--red-f1)',
            width: '80px',
            marginBottom: '32px'
          }}></div>
          <div style={{ 
            fontSize: '18px', 
            lineHeight: '1.8', 
            color: 'var(--text-main)', 
            whiteSpace: 'pre-wrap'
          }}>
            {activeArticle.content}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container animate-fade-in" style={{ paddingTop: '120px', paddingBottom: '80px' }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <span style={{ color: 'var(--red-f1)', fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Racing bulletins & briefings</span>
        <h1 style={{ fontSize: '42px', textTransform: 'uppercase', marginBottom: '16px' }}>F1 Newsroom</h1>
      </div>

      <SearchBar value={searchQuery} onChange={setSearchQuery} placeholder="Search news titles and content..." />

      {filteredArticles.length === 0 ? (
        <div style={{ textAlign: 'center', margin: '80px 0', color: 'var(--text-muted)' }}>
          <h3>No news articles match your search parameters</h3>
        </div>
      ) : (
        <div className="cards-grid">
          {filteredArticles.map((article) => (
            <div key={article._id} className="card">
              <div style={{ padding: '24px', flexGrow: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--text-muted)', marginBottom: '12px' }}>
                  <span>✍️ {article.author}</span>
                  <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
                </div>
                <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '12px', lineHeight: '1.2' }}>{article.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '14px', WebkitLineClamp: 3, display: '-webkit-box', WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {article.summary || article.content}
                </p>
              </div>
              <div className="card-footer">
                <button onClick={() => setActiveArticle(article)} className="card-link" style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                  Read Full Story &rarr;
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
