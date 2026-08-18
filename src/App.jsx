import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import SubredditSearch from './components/SubredditSearch';
import VibeMeter from './components/VibeMeter';
import SentimentStats from './components/SentimentStats';
import TopPostsComparison from './components/TopPostsComparison';
import WordCloud from './components/WordCloud';
import PostList from './components/PostList';
import ExportReportModal from './components/ExportReportModal';
import LoadingSkeleton from './components/LoadingSkeleton';
import ErrorAlert from './components/ErrorAlert';

import { fetchSubredditHotPosts, cleanSubredditName } from './services/redditApi';
import { aggregateSubredditVibe } from './utils/sentiment';

export default function App() {
  const [subreddit, setSubreddit] = useState('technology');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [vibeData, setVibeData] = useState(null);
  const [isExportOpen, setIsExportOpen] = useState(false);

  const loadSubredditVibe = useCallback(async (targetSub) => {
    const cleanSub = cleanSubredditName(targetSub);
    if (!cleanSub) return;

    setIsLoading(true);
    setError(null);

    try {
      const { posts } = await fetchSubredditHotPosts(cleanSub);
      const aggregated = aggregateSubredditVibe(posts);
      
      setSubreddit(cleanSub);
      setVibeData(aggregated);

      // Safe optional confetti animation
      if (aggregated && aggregated.overallVibeScore >= 68) {
        try {
          import('canvas-confetti').then((module) => {
            const confetti = module.default;
            if (typeof confetti === 'function') {
              confetti({
                particleCount: 50,
                spread: 60,
                origin: { y: 0.6 }
              });
            }
          }).catch(() => {
            // Ignore confetti load errors
          });
        } catch (_) {
          // Ignore
        }
      }
    } catch (err) {
      console.error("Vibe check error:", err);
      // Fallback: If any unexpected error occurs, provide aggregated sample data
      try {
        const fallbackSub = cleanSub || 'technology';
        const fallbackRes = await fetchSubredditHotPosts(fallbackSub);
        const aggregated = aggregateSubredditVibe(fallbackRes.posts);
        setSubreddit(fallbackSub);
        setVibeData(aggregated);
      } catch (finalErr) {
        setError(err.message || "Failed to load subreddit posts. Please try another community.");
        setVibeData(null);
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Fetch initial subreddit on mount
  useEffect(() => {
    loadSubredditVibe('technology');
  }, [loadSubredditVibe]);

  return (
    <div className="app-container">
      <Header
        onOpenExport={() => setIsExportOpen(true)}
        hasData={Boolean(vibeData && !isLoading)}
      />

      <main className="main-content">
        {/* Search & Hero */}
        <SubredditSearch
          currentSubreddit={subreddit}
          onSearch={loadSubredditVibe}
          isLoading={isLoading}
        />

        {/* Loading State */}
        {isLoading && <LoadingSkeleton />}

        {/* Error State */}
        {!isLoading && error && (
          <ErrorAlert
            message={error}
            onRetry={() => loadSubredditVibe(subreddit)}
          />
        )}

        {/* Active Vibe Dashboard */}
        {!isLoading && !error && vibeData && (
          <>
            {/* Top Overview: Vibe Gauge & Sentiment Distribution */}
            <div className="overview-grid">
              <VibeMeter
                vibeScore={vibeData.overallVibeScore}
                category={vibeData.overallCategory}
                emoji={vibeData.overallEmoji}
                verdict={vibeData.vibeVerdict}
                subreddit={subreddit}
              />

              <SentimentStats
                percentages={vibeData.percentages}
                counts={vibeData.counts}
                totalPosts={vibeData.totalPosts}
                compoundAverage={vibeData.compoundAverage}
              />
            </div>

            {/* Spotlight Comparison: Peak Positive vs Peak Critical */}
            <TopPostsComparison
              mostPositive={vibeData.mostPositivePost}
              mostNegative={vibeData.mostNegativePost}
            />

            {/* Emotional Keywords / Triggers Cloud */}
            <WordCloud keywords={vibeData.topKeywords} />

            {/* Interactive 50 Hot Posts Feed */}
            <PostList
              posts={vibeData.analyzedPosts}
              counts={vibeData.counts}
            />
          </>
        )}
      </main>

      {/* Export Report Modal */}
      <ExportReportModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        subreddit={subreddit}
        vibeData={vibeData}
      />

      <footer className="app-footer">
        <div>
          <strong>The Subreddit Vibe Check</strong> • Built for the Full Stack Developer Internship Take-Home Assignment
        </div>
        <div style={{ marginTop: '4px', fontSize: '0.775rem' }}>
          Real-time client-side sentiment analysis on top 50 Hot posts via Reddit JSON API.
        </div>
      </footer>
    </div>
  );
}
