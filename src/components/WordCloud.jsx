import React from 'react';
import { Tag } from 'lucide-react';

export default function WordCloud({ keywords = [], onFilterKeyword }) {
  if (!keywords || keywords.length === 0) return null;

  return (
    <div className="card keywords-card">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Tag size={18} color="var(--accent-primary)" />
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Key Sentiment Triggers</h3>
        </div>
        <span style={{ fontSize: '0.775rem', color: 'var(--text-muted)' }}>
          Emotional keywords extracted from titles
        </span>
      </div>

      <div className="keywords-cloud">
        {keywords.map((kw, idx) => {
          let badgeClass = 'badge-neutral';
          if (kw.score > 0) badgeClass = 'badge-positive';
          else if (kw.score < 0) badgeClass = 'badge-negative';

          return (
            <span
              key={`${kw.word}-${idx}`}
              className={`keyword-pill ${badgeClass}`}
              title={`Polarity Score: ${kw.score > 0 ? '+' : ''}${kw.score}, Frequency: ${kw.count}`}
            >
              <span>{kw.word}</span>
              <span className="keyword-count">{kw.count}x</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
