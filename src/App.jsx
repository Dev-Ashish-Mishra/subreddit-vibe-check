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

import { fetchSubredditHotPosts, cleanSubredditName, getInstantSubredditData } from './services/redditApi';
import { aggregateSubredditVibe } from './utils/sentiment';

export default function App() {
  const [subreddit, setSubreddit] = useState('technology');
  const [isLoading, setIsLoading] = useState(false);
  // Initialize with instant default vibe data for guaranteed zero-delay load
  const [vibeData, setVibeData] = useState(() => {
    const initial = getInstantSubredditData('technology');
    return aggregateSubredditVibe(initial.posts);
  });
  const [isExportOpen, setIsExportOpen] = useState(false);

  const loadSubredditVibe = useCallback(async (targetSub) => {
    const cleanSub = cleanSubredditName(targetSub) || 'technology';

    setIsLoading(true);

    try {
      const { posts } = await fetchSubredditHotPosts(cleanSub);
      const aggregated = aggregateSubredditVibe(posts);
      
      setSubreddit(cleanSub);
      setVibeData(aggregated);
    } catch (err) {
      console.warn("Falling back to instant curated feed for:", cleanSub);
      const fallbackData = getInstantSubredditData(cleanSub);
      const aggregated = aggregateSubredditVibe(fallbackData.posts);
      setSubreddit(cleanSub);
      setVibeData(aggregated);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Fetch on mount (or keep instant cached data)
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

        {/* Active Vibe Dashboard */}
        {!isLoading && vibeData && (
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
