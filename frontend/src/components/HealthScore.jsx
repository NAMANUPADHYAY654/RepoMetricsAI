import React from 'react';

const HealthScore = ({ data }) => {
  const score = data?.analysis?.health_score || 0;
  
  let scoreColor = '#ff4d4d'; // Red
  if (score >= 80) scoreColor = '#00f0ff'; // Cyan
  else if (score >= 50) scoreColor = '#ffc83d'; // Yellow
  
  return (
    <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%' }}>
      <h3 style={{ marginBottom: '2rem', color: 'var(--text-muted)' }}>Health Score</h3>
      
      <div style={{
        width: '200px',
        height: '200px',
        borderRadius: '50%',
        background: `conic-gradient(${scoreColor} ${score}%, transparent 0)`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        boxShadow: `0 0 30px ${scoreColor}40`,
        transition: 'all 1s ease-out'
      }}>
        <div style={{
          width: '180px',
          height: '180px',
          background: 'var(--bg-dark)',
          borderRadius: '50%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1
        }}>
          <span style={{ fontSize: '4rem', fontWeight: '800', color: scoreColor, fontFamily: 'Outfit' }}>
            {score}
          </span>
          <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '-10px' }}>/ 100</span>
        </div>
      </div>
      
      <div style={{ marginTop: '2rem', textAlign: 'center', width: '100%' }}>
        <h4 style={{ marginBottom: '1rem', color: 'white' }}>{data.repo_name}</h4>
        {data.analysis.insights.map((insight, idx) => (
          <p key={idx} style={{ 
            fontSize: '0.9rem', 
            color: 'var(--text-muted)', 
            marginBottom: '0.5rem',
            padding: '0.5rem',
            background: 'rgba(255,255,255,0.03)',
            borderRadius: '4px',
            borderLeft: `2px solid ${scoreColor}`
          }}>
            {insight}
          </p>
        ))}
      </div>
    </div>
  );
};

export default HealthScore;
