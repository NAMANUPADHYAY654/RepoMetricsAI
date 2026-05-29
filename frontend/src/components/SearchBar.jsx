import React, { useState } from 'react';

const SearchBar = ({ onSearch, loading }) => {
  const [url, setUrl] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (url.trim()) {
      onSearch(url.trim());
    }
  };

  return (
    <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
      <h2 style={{ marginBottom: '1.5rem', fontWeight: 400 }}>Analyze Repository Health</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
        <input
          type="text"
          placeholder="https://github.com/facebook/react"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          style={{
            padding: '1rem 1.5rem',
            borderRadius: '8px',
            border: '1px solid rgba(255,255,255,0.2)',
            background: 'rgba(0,0,0,0.3)',
            color: 'white',
            width: '100%',
            maxWidth: '500px',
            fontSize: '1rem',
            outline: 'none',
            transition: 'all 0.3s ease'
          }}
          onFocus={(e) => e.target.style.borderColor = 'var(--accent-cyan)'}
          onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.2)'}
        />
        <button
          type="submit"
          disabled={loading || !url}
          style={{
            padding: '1rem 2rem',
            borderRadius: '8px',
            border: 'none',
            background: 'linear-gradient(90deg, var(--accent-purple), var(--accent-cyan))',
            color: 'white',
            fontWeight: 600,
            cursor: loading ? 'not-allowed' : 'pointer',
            opacity: loading || !url ? 0.7 : 1,
            transition: 'all 0.3s ease',
            animation: loading ? 'pulse 1s infinite' : 'none',
            whiteSpace: 'nowrap'
          }}
          onMouseEnter={(e) => { if(!loading && url) e.target.style.animation = 'glow 1.5s infinite'; }}
          onMouseLeave={(e) => { e.target.style.animation = 'none'; }}
        >
          {loading ? 'Analyzing...' : 'Scan Now'}
        </button>
      </form>
    </div>
  );
};

export default SearchBar;
