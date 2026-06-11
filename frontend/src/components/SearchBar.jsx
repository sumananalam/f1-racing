import React from 'react';

export default function SearchBar({ value, onChange, placeholder = "Search drivers, teams, or races..." }) {
  return (
    <div className="search-container">
      <span style={{ fontSize: '18px', marginRight: '8px', opacity: 0.7 }}>🔍</span>
      <input
        type="text"
        className="search-input"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <button 
          onClick={() => onChange('')} 
          style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px', opacity: 0.6 }}
        >
          ❌
        </button>
      )}
    </div>
  );
}
