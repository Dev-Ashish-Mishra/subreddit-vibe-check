import React, { useState, useMemo } from 'react';
import PostCard from './PostCard';
import { Filter, Search, ArrowDownUp } from 'lucide-react';

export default function PostList({ posts = [], counts }) {
  const [filter, setFilter] = useState('all'); // all | positive | neutral | negative
  const [sortBy, setSortBy] = useState('rank'); // rank | vibe-desc | vibe-asc | score-desc | comments-desc
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = useMemo(() => {
    let result = [...posts];

    // Filter by sentiment type
    if (filter === 'positive') {
      result = result.filter(p => p.sentiment.category.includes('Positive'));
    } else if (filter === 'neutral') {
      result = result.filter(p => p.sentiment.category === 'Neutral');
    } else if (filter === 'negative') {
      result = result.filter(p => p.sentiment.category.includes('Negative'));
    }

    // Filter by query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.author.toLowerCase().includes(q) ||
        (p.flair && p.flair.toLowerCase().includes(q))
      );
    }

    // Sorting
    if (sortBy === 'vibe-desc') {
      result.sort((a, b) => b.sentiment.vibeScore - a.sentiment.vibeScore);
    } else if (sortBy === 'vibe-asc') {
      result.sort((a, b) => a.sentiment.vibeScore - b.sentiment.vibeScore);
    } else if (sortBy === 'score-desc') {
      result.sort((a, b) => b.score - a.score);
    } else if (sortBy === 'comments-desc') {
      result.sort((a, b) => b.num_comments - a.num_comments);
    } else {
      result.sort((a, b) => a.rank - b.rank);
    }

    return result;
  }, [posts, filter, sortBy, searchQuery]);

  return (
    <div className="feed-section">
      <div className="feed-controls">
        {/* Filter Pills */}
        <div className="filter-pills">
          <button
            type="button"
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Posts ({posts.length})
          </button>
          <button
            type="button"
            className={`filter-btn ${filter === 'positive' ? 'active' : ''}`}
            onClick={() => setFilter('positive')}
          >
            Positive ({counts?.positive || 0})
          </button>
          <button
            type="button"
            className={`filter-btn ${filter === 'neutral' ? 'active' : ''}`}
            onClick={() => setFilter('neutral')}
          >
            Neutral ({counts?.neutral || 0})
          </button>
          <button
            type="button"
            className={`filter-btn ${filter === 'negative' ? 'active' : ''}`}
            onClick={() => setFilter('negative')}
          >
            Negative ({counts?.negative || 0})
          </button>
        </div>

        {/* Search & Sort */}
        <div className="sort-and-search">
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <input
              type="text"
              placeholder="Search feed..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="feed-search-input"
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <ArrowDownUp size={15} color="var(--text-muted)" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="feed-sort-select"
            >
              <option value="rank">Reddit Hot Rank</option>
              <option value="vibe-desc">Most Positive First</option>
              <option value="vibe-asc">Most Critical First</option>
              <option value="score-desc">Most Upvoted</option>
              <option value="comments-desc">Most Discussed</option>
            </select>
          </div>
        </div>
      </div>

      {/* Post List */}
      <div className="post-list">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))
        ) : (
          <div className="card" style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--text-muted)' }}>
            No posts match the selected filter or search keyword.
          </div>
        )}
      </div>
    </div>
  );
}
