import React from 'react';
import { ThumbsUp, MessageSquare, ExternalLink, Clock } from 'lucide-react';

function formatRelativeTime(utcSeconds) {
  const now = Math.floor(Date.now() / 1000);
  const diffSec = Math.max(0, now - utcSeconds);
  const diffHours = Math.floor(diffSec / 3600);
  if (diffHours < 1) {
    const mins = Math.floor(diffSec / 60);
    return `${mins}m ago`;
  }
  if (diffHours < 24) {
    return `${diffHours}h ago`;
  }
  const days = Math.floor(diffHours / 24);
  return `${days}d ago`;
}

export default function PostCard({ post }) {
  const { rank, title, author, score, num_comments, permalink, created_utc, flair, sentiment } = post;

  let badgeClass = 'badge-neutral';
  if (sentiment.category === 'Very Positive') badgeClass = 'badge-positive-high';
  else if (sentiment.category === 'Positive') badgeClass = 'badge-positive';
  else if (sentiment.category === 'Very Negative') badgeClass = 'badge-negative-high';
  else if (sentiment.category === 'Negative') badgeClass = 'badge-negative';

  return (
    <div className="post-card">
      <div className="post-rank">#{rank}</div>

      <div className="post-body">
        <a
          href={permalink}
          target="_blank"
          rel="noopener noreferrer"
          className="post-title-link"
        >
          {title}
        </a>

        <div className="post-meta-row">
          {flair && <span className="post-flair">{flair}</span>}

          <span className="meta-item">
            <ThumbsUp size={13} />
            <span>{score.toLocaleString()}</span>
          </span>

          <span className="meta-item">
            <MessageSquare size={13} />
            <span>{num_comments.toLocaleString()}</span>
          </span>

          <span className="meta-item">
            <Clock size={13} />
            <span>{formatRelativeTime(created_utc)}</span>
          </span>

          <span>by u/{author}</span>

          {sentiment.emotionTags && sentiment.emotionTags.length > 0 && (
            <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontStyle: 'italic' }}>
              • {sentiment.emotionTags[0]}
            </span>
          )}
        </div>
      </div>

      <div className="post-sentiment-side">
        <span className={`badge ${badgeClass}`}>
          <span>{sentiment.emoji}</span>
          <span>{sentiment.category}</span>
        </span>
        <div className="post-vibe-score" style={{ color: 'var(--text-secondary)' }}>
          Vibe: <strong style={{ color: 'var(--text-primary)' }}>{sentiment.vibeScore}</strong>/100
        </div>
      </div>
    </div>
  );
}
