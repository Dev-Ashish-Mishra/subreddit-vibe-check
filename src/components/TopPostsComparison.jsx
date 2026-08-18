import React from 'react';
import { ThumbsUp, MessageSquare, ExternalLink, Sparkles, AlertTriangle } from 'lucide-react';

export default function TopPostsComparison({ mostPositive, mostNegative }) {
  if (!mostPositive && !mostNegative) return null;

  return (
    <div className="spotlight-grid">
      {/* Most Positive Post */}
      {mostPositive && (
        <div className="card spotlight-card spotlight-positive">
          <div>
            <div className="spotlight-tag" style={{ marginBottom: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--sentiment-pos-high)', fontWeight: 700, fontSize: '0.85rem' }}>
                <Sparkles size={16} />
                <span>Peak Positive Vibe</span>
              </div>
              <span className="badge badge-positive-high">
                {mostPositive.sentiment.emoji} {mostPositive.sentiment.vibeScore}/100 Vibe
              </span>
            </div>

            <a
              href={mostPositive.permalink}
              target="_blank"
              rel="noopener noreferrer"
              className="spotlight-post-title post-title-link"
            >
              {mostPositive.title}
            </a>
          </div>

          <div className="spotlight-meta">
            <div style={{ display: 'flex', gap: '14px' }}>
              <span className="meta-item">
                <ThumbsUp size={14} />
                <span>{mostPositive.score.toLocaleString()}</span>
              </span>
              <span className="meta-item">
                <MessageSquare size={14} />
                <span>{mostPositive.num_comments.toLocaleString()}</span>
              </span>
              <span>u/{mostPositive.author}</span>
            </div>

            <a
              href={mostPositive.permalink}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: 'var(--accent-primary)', fontWeight: 600 }}
            >
              <span>Reddit</span>
              <ExternalLink size={13} />
            </a>
          </div>
        </div>
      )}

      {/* Most Negative Post */}
      {mostNegative && (
        <div className="card spotlight-card spotlight-negative">
          <div>
            <div className="spotlight-tag" style={{ marginBottom: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--sentiment-neg-high)', fontWeight: 700, fontSize: '0.85rem' }}>
                <AlertTriangle size={16} />
                <span>Peak Critical / Heavy Vibe</span>
              </div>
              <span className="badge badge-negative-high">
                {mostNegative.sentiment.emoji} {mostNegative.sentiment.vibeScore}/100 Vibe
              </span>
            </div>

            <a
              href={mostNegative.permalink}
              target="_blank"
              rel="noopener noreferrer"
              className="spotlight-post-title post-title-link"
            >
              {mostNegative.title}
            </a>
          </div>

          <div className="spotlight-meta">
            <div style={{ display: 'flex', gap: '14px' }}>
              <span className="meta-item">
                <ThumbsUp size={14} />
                <span>{mostNegative.score.toLocaleString()}</span>
              </span>
              <span className="meta-item">
                <MessageSquare size={14} />
                <span>{mostNegative.num_comments.toLocaleString()}</span>
              </span>
              <span>u/{mostNegative.author}</span>
            </div>

            <a
              href={mostNegative.permalink}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: 'var(--accent-primary)', fontWeight: 600 }}
            >
              <span>Reddit</span>
              <ExternalLink size={13} />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
