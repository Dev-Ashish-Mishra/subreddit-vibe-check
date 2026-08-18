import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

export default function ErrorAlert({ message, onRetry }) {
  return (
    <div
      className="card"
      style={{
        backgroundColor: 'var(--sentiment-neg-high-bg)',
        borderColor: 'var(--sentiment-neg-high-border)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        padding: '36px 24px',
        gap: '16px'
      }}
    >
      <div
        style={{
          width: '48px',
          height: '48px',
          borderRadius: '50%',
          backgroundColor: 'rgba(244, 63, 94, 0.2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--sentiment-neg-high)'
        }}
      >
        <AlertCircle size={28} />
      </div>

      <div>
        <h3 style={{ fontSize: '1.2rem', marginBottom: '6px' }}>Failed to Fetch Subreddit</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.925rem', maxWidth: '460px' }}>
          {message || 'Could not retrieve data from Reddit. Please check the spelling or try another subreddit.'}
        </p>
      </div>

      {onRetry && (
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onRetry}
          style={{ borderColor: 'var(--sentiment-neg-high-border)' }}
        >
          <RefreshCw size={16} />
          <span>Try Again</span>
        </button>
      )}
    </div>
  );
}
