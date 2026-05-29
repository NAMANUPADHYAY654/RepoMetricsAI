import React from 'react';

const MetricCard = ({ title, value, score, maxScore }) => (
  <div style={{
    background: 'rgba(0,0,0,0.2)',
    padding: '1.5rem',
    borderRadius: '12px',
    border: '1px solid var(--border-color)',
    position: 'relative',
    overflow: 'hidden'
  }}>
    <h4 style={{ color: 'var(--text-muted)', marginBottom: '0.5rem', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>{title}</h4>
    <div style={{ fontSize: '1.8rem', fontWeight: 600, fontFamily: 'Outfit', color: 'white' }}>{value}</div>
    
    <div style={{
      position: 'absolute',
      bottom: 0,
      left: 0,
      height: '4px',
      background: 'linear-gradient(90deg, var(--accent-purple), var(--accent-cyan))',
      width: `${(score / maxScore) * 100}%`,
      transition: 'width 1s ease-out'
    }} />
  </div>
);

const MetricCards = ({ data }) => {
  const { raw_metrics, analysis } = data;
  const { breakdown } = analysis;
  
  return (
    <div className="glass-panel" style={{ padding: '2rem', height: '100%' }}>
      <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-muted)' }}>Repository Metrics</h3>
      
      <p style={{ marginBottom: '2rem', color: '#c0c5d0', lineHeight: 1.6 }}>
        {data.description || 'No description available for this repository.'}
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        <MetricCard 
          title="Stars" 
          value={raw_metrics.stars.toLocaleString()} 
          score={breakdown.engagement} 
          maxScore={30} 
        />
        <MetricCard 
          title="Open Issues" 
          value={raw_metrics.open_issues.toLocaleString()} 
          score={breakdown.issue_management} 
          maxScore={20} 
        />
        <MetricCard 
          title="Recent Activity" 
          value={`${raw_metrics.recent_commits} commits`} 
          score={breakdown.activity} 
          maxScore={30} 
        />
        <MetricCard 
          title="Forks" 
          value={raw_metrics.forks.toLocaleString()} 
          score={breakdown.engagement} 
          maxScore={30} 
        />
      </div>
      
      <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
        {raw_metrics.has_wiki && (
          <span style={{ padding: '4px 12px', background: 'rgba(138, 43, 226, 0.2)', color: 'var(--accent-purple)', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 600 }}>Wiki Active</span>
        )}
        <span style={{ padding: '4px 12px', background: 'rgba(0, 240, 255, 0.2)', color: 'var(--accent-cyan)', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 600 }}>
          {raw_metrics.size_kb > 1024 ? `${(raw_metrics.size_kb / 1024).toFixed(1)} MB` : `${raw_metrics.size_kb} KB`}
        </span>
      </div>
    </div>
  );
};

export default MetricCards;
