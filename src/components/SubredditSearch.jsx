import React, { useState } from 'react';
import { Search, Loader2, ArrowRight } from 'lucide-react';
import { POPULAR_SUBREDDITS, cleanSubredditName } from '../services/redditApi';

export default function SubredditSearch({ currentSubreddit, onSearch, isLoading }) {
  const [inputVal, setInputVal] = useState(currentSubreddit || 'technology');

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = cleanSubredditName(inputVal);
    if (cleaned) {
      onSearch(cleaned);
    }
  };

  const handleSelectPreset = (subName) => {
    setInputVal(subName);
    onSearch(subName);
  };

  return (
    <div className="hero-section">
      <h1 className="hero-title">
        Discover the True Sentiment of Any Reddit Community
      </h1>
      <p className="hero-description">
        We fetch the top 50 <strong>Hot</strong> posts in real-time and run client-side natural language sentiment analysis on every title to check the vibe.
      </p>

      <form className="search-form" onSubmit={handleSubmit}>
        <div className="search-input-group">
          <span className="search-prefix">r/</span>
          <input
            type="text"
            className="search-input"
            placeholder="e.g. technology, wallstreetbets, aww"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            disabled={isLoading}
          />
        </div>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={isLoading || !inputVal.trim()}
        >
          {isLoading ? (
            <>
              <Loader2 className="animate-spin" size={18} />
              <span>Analyzing...</span>
            </>
          ) : (
            <>
              <span>Check Vibe</span>
              <ArrowRight size={18} />
            </>
          )}
        </button>
      </form>

      <div className="presets-container">
        <span className="presets-label">Popular Vibes:</span>
        {POPULAR_SUBREDDITS.map((preset) => {
          const isActive = currentSubreddit && currentSubreddit.toLowerCase() === preset.name.toLowerCase();
          return (
            <button
              key={preset.name}
              type="button"
              className={`preset-chip ${isActive ? 'active' : ''}`}
              onClick={() => handleSelectPreset(preset.name)}
              disabled={isLoading}
              title={preset.description}
            >
              <span>{preset.icon}</span>
              <span>{preset.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
