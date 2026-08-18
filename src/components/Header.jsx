import React from 'react';
import { Sparkles, Share2 } from 'lucide-react';

export default function Header({ onOpenExport, hasData }) {
  return (
    <header className="header-wrapper">
      <div className="header-container">
        <div className="brand-logo">
          <div className="logo-orb">
            🔮
          </div>
          <div>
            <div className="brand-title">The Subreddit Vibe Check</div>
            <div className="brand-subtitle">Real-time Reddit Sentiment & Community Mood Analyzer</div>
          </div>
        </div>

        {hasData && (
          <button
            className="btn btn-secondary"
            onClick={onOpenExport}
            title="Export Vibe Report"
          >
            <Share2 size={16} />
            <span>Export Report</span>
          </button>
        )}
      </div>
    </header>
  );
}
