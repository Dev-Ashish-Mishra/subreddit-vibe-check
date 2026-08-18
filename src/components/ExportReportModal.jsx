import React, { useState } from 'react';
import { X, Copy, Check } from 'lucide-react';

export default function ExportReportModal({ isOpen, onClose, subreddit, vibeData }) {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !vibeData) return null;

  const reportContent = `
# 🔮 The Subreddit Vibe Check: r/${subreddit}
- **Vibe Index**: ${vibeData.overallVibeScore}/100 (${vibeData.overallEmoji} ${vibeData.overallCategory})
- **Sample Size**: Top ${vibeData.totalPosts} Hot Posts
- **Sentiment Breakdown**:
  - Positive: ${vibeData.percentages.positive}% (${vibeData.counts.positive} posts)
  - Neutral: ${vibeData.percentages.neutral}% (${vibeData.counts.neutral} posts)
  - Negative: ${vibeData.percentages.negative}% (${vibeData.counts.negative} posts)
- **Mean Polarity**: ${vibeData.compoundAverage}

## 🌟 Peak Positive Post
- "${vibeData.mostPositivePost?.title || 'N/A'}"
- Score: ${vibeData.mostPositivePost?.score.toLocaleString()} upvotes | Vibe: ${vibeData.mostPositivePost?.sentiment.vibeScore}/100

## ⚡ Peak Critical Post
- "${vibeData.mostNegativePost?.title || 'N/A'}"
- Score: ${vibeData.mostNegativePost?.score.toLocaleString()} upvotes | Vibe: ${vibeData.mostNegativePost?.sentiment.vibeScore}/100

## 📝 Verdict
${vibeData.vibeVerdict}

*Generated via The Subreddit Vibe Check*
`.trim();

  const handleCopy = () => {
    navigator.clipboard.writeText(reportContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Vibe Check Summary Report</h3>
          <button
            type="button"
            onClick={onClose}
            style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
          >
            <X size={20} />
          </button>
        </div>

        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
          Copy this formatted report to share with colleagues or include in project documentation.
        </p>

        <textarea
          className="modal-textarea"
          value={reportContent}
          readOnly
        />

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
          <button className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
          <button className="btn btn-primary" onClick={handleCopy}>
            {copied ? (
              <>
                <Check size={16} />
                <span>Copied to Clipboard!</span>
              </>
            ) : (
              <>
                <Copy size={16} />
                <span>Copy Markdown</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
