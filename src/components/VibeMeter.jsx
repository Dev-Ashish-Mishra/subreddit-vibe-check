import React from 'react';
import { Activity } from 'lucide-react';

export default function VibeMeter({ vibeScore, category, emoji, verdict, subreddit }) {
  // Calculate SVG arc parameters
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  // Progress from 0 to 100
  const normalizedScore = Math.max(0, Math.min(100, vibeScore));
  const strokeDashoffset = circumference - (normalizedScore / 100) * circumference;

  // Determine color based on score
  let strokeColor = '#38BDF8';
  let badgeClass = 'badge-neutral';

  if (vibeScore >= 72) {
    strokeColor = '#10B981'; // Emerald
    badgeClass = 'badge-positive-high';
  } else if (vibeScore >= 56) {
    strokeColor = '#34D399'; // Green
    badgeClass = 'badge-positive';
  } else if (vibeScore <= 28) {
    strokeColor = '#F43F5E'; // Red
    badgeClass = 'badge-negative-high';
  } else if (vibeScore <= 44) {
    strokeColor = '#FB923C'; // Orange
    badgeClass = 'badge-negative';
  } else {
    strokeColor = '#94A3B8'; // Slate
    badgeClass = 'badge-neutral';
  }

  return (
    <div className="card vibe-meter-card">
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '16px' }}>
        <Activity size={16} />
        <span>r/{subreddit} Overall Vibe Index</span>
      </div>

      <div className="vibe-gauge-wrapper">
        <svg className="vibe-gauge-svg" viewBox="0 0 200 200">
          <circle
            className="vibe-gauge-track"
            cx="100"
            cy="100"
            r={radius}
          />
          <circle
            className="vibe-gauge-fill"
            cx="100"
            cy="100"
            r={radius}
            stroke={strokeColor}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
          />
        </svg>

        <div className="vibe-gauge-center">
          <div className="vibe-number" style={{ color: strokeColor }}>
            {vibeScore}
          </div>
          <div className="vibe-max">/ 100</div>
        </div>
      </div>

      <div className={`badge ${badgeClass} vibe-category-badge`}>
        <span>{emoji}</span>
        <span>{category}</span>
      </div>

      <p className="vibe-verdict-text">{verdict}</p>
    </div>
  );
}
