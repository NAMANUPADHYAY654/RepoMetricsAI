import React, { useState } from 'react';
import SearchBar from './components/SearchBar';
import HealthScore from './components/HealthScore';
import MetricCards from './components/MetricCards';
import './index.css';

function App() {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  const handleSearch = async (url) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('https://backend-three-rust-24.vercel.app/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url })
      });
      
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.detail || 'Failed to analyze repository');
      }
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <header style={{ textAlign: 'center', marginBottom: '3rem', animation: 'float 6s ease-in-out infinite' }}>
        <h1 className="gradient-text" style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>RepoMetrics AI</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', fontWeight: 300 }}>
          Next-Gen Open Source Health & Maintainability Analyzer
        </p>
      </header>

      <main>
        <SearchBar onSearch={handleSearch} loading={loading} />

        {error && (
          <div className="glass-panel" style={{ color: '#ff4d4d', padding: '1rem', marginTop: '2rem', textAlign: 'center', border: '1px solid #ff4d4d33' }}>
            {error}
          </div>
        )}

        {data && !loading && (
          <div style={{ marginTop: '3rem', display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem', alignItems: 'start' }}>
            <HealthScore data={data} />
            <MetricCards data={data} />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
