import React from 'react';
import { Smile, Minus, Frown, BarChart3 } from 'lucide-react';

export default function SentimentStats({ percentages, counts, totalPosts, compoundAverage }) {
  return (
    <div className="card sentiment-stats-card">
      <div className="stats-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <BarChart3 size={20} color="var(--accent-primary)" />
          <h3 className="stats-title">Sentiment Distribution</h3>
        </div>
        <span className="stats-badge">Sample: Top {totalPosts} Hot Posts</span>
      </div>

      <div className="metrics-row">
        {/* Positive Metric */}
        <div className="metric-box" style={{ borderColor: 'var(--sentiment-pos-border)' }}>
          <div className="metric-label" style={{ color: 'var(--sentiment-pos)' }}>
            <Smile size={16} />
            <span>Positive</span>
          </div>
          <div className="metric-value" style={{ color: 'var(--sentiment-pos)' }}>
            {percentages.positive}%
          </div>
          <div className="metric-count">
            {counts.positive} of {totalPosts} posts
          </div>
        </div>

        {/* Neutral Metric */}
        <div className="metric-box" style={{ borderColor: 'var(--sentiment-neu-border)' }}>
          <div className="metric-label" style={{ color: 'var(--sentiment-neu)' }}>
            <Minus size={16} />
            <span>Neutral</span>
          </div>
          <div className="metric-value" style={{ color: 'var(--sentiment-neu)' }}>
            {percentages.neutral}%
          </div>
          <div className="metric-count">
            {counts.neutral} of {totalPosts} posts
          </div>
        </div>

        {/* Negative Metric */}
        <div className="metric-box" style={{ borderColor: 'var(--sentiment-neg-border)' }}>
          <div className="metric-label" style={{ color: 'var(--sentiment-neg)' }}>
            <Frown size={16} />
            <span>Negative</span>
          </div>
          <div className="metric-value" style={{ color: 'var(--sentiment-neg)' }}>
            {percentages.negative}%
          </div>
          <div className="metric-count">
            {counts.negative} of {totalPosts} posts
          </div>
        </div>
      </div>

      {/* Visual Distribution Progress Bar */}
      <div className="distribution-section">
        <div className="distribution-bar">
          <div
            className="dist-segment dist-positive"
            style={{ width: `${percentages.positive}%` }}
            title={`Positive: ${percentages.positive}%`}
          />
          <div
            className="dist-segment dist-neutral"
            style={{ width: `${percentages.neutral}%` }}
            title={`Neutral: ${percentages.neutral}%`}
          />
          <div
            className="dist-segment dist-negative"
            style={{ width: `${percentages.negative}%` }}
            title={`Negative: ${percentages.negative}%`}
          />
        </div>

        <div className="distribution-legend">
          <div className="legend-item">
            <span className="legend-dot" style={{ background: 'var(--sentiment-pos-high)' }} />
            <span>Positive ({percentages.positive}%)</span>
          </div>
          <div className="legend-item">
            <span className="legend-dot" style={{ background: 'var(--sentiment-neu)' }} />
            <span>Neutral ({percentages.neutral}%)</span>
          </div>
          <div className="legend-item">
            <span className="legend-dot" style={{ background: 'var(--sentiment-neg-high)' }} />
            <span>Negative ({percentages.negative}%)</span>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.825rem', color: 'var(--text-secondary)', background: 'var(--bg-surface-elevated)', padding: '10px 14px', borderRadius: 'var(--radius-sm)' }}>
        <span>Mean Polarity (Compound Valence):</span>
        <strong style={{ fontFamily: 'var(--font-mono)', color: compoundAverage >= 0 ? 'var(--sentiment-pos)' : 'var(--sentiment-neg)' }}>
          {compoundAverage > 0 ? `+${compoundAverage}` : compoundAverage}
        </strong>
      </div>
    </div>
  );
}
