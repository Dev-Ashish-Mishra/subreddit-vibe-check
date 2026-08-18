/**
 * Reddit Data Fetching Service
 * Fetches top 50 "Hot" posts with multiple fallback routes & CORS handling.
 */

// Popular / Recommended subreddits for quick selection
export const POPULAR_SUBREDDITS = [
  { name: "technology", label: "r/technology", icon: "💻", description: "Tech news & discussions" },
  { name: "science", label: "r/science", icon: "🔬", description: "Scientific breakthroughs & research" },
  { name: "worldnews", label: "r/worldnews", icon: "🌍", description: "Major global events" },
  { name: "aww", label: "r/aww", icon: "🐶", description: "Cute & wholesome animals" },
  { name: "wallstreetbets", label: "r/wallstreetbets", icon: "🚀", description: "Stock market & financial chaos" },
  { name: "gaming", label: "r/gaming", icon: "🎮", description: "Video games news & community" },
  { name: "AskReddit", label: "r/AskReddit", icon: "💬", description: "Open questions & stories" },
  { name: "movies", label: "r/movies", icon: "🎬", description: "Cinema reviews & announcements" },
  { name: "todayilearned", label: "r/todayilearned", icon: "💡", description: "Fascinating facts" },
  { name: "philosophy", label: "r/philosophy", icon: "🤔", description: "Deep thoughts & ethics" }
];

/**
 * Cleans user input to extract clean subreddit name
 * @param {string} input - raw input like "r/technology", "https://reddit.com/r/technology"
 * @returns {string} clean subreddit name
 */
export function cleanSubredditName(input = "") {
  if (!input) return "";
  let clean = input.trim();
  
  // Strip url patterns
  clean = clean.replace(/https?:\/\/(www\.)?reddit\.com\/r\//i, "");
  // Strip r/ or /r/ prefix
  clean = clean.replace(/^\/?r\//i, "");
  // Strip trailing slashes and queries
  clean = clean.split("/")[0].split("?")[0].trim();
  
  return clean;
}

/**
 * Fetches 50 Hot posts from the requested subreddit
 * @param {string} rawSubreddit - Subreddit name
 * @returns {Promise<Array>} Array of 50 parsed post objects
 */
export async function fetchSubredditHotPosts(rawSubreddit) {
  const subreddit = cleanSubredditName(rawSubreddit);
  if (!subreddit) {
    throw new Error("Please enter a valid subreddit name.");
  }

  // List of primary and fallback endpoints
  const endpoints = [
    `https://www.reddit.com/r/${subreddit}/hot.json?limit=50&raw_json=1`,
    `https://api.reddit.com/r/${subreddit}/hot?limit=50&raw_json=1`,
    `https://api.allorigins.win/raw?url=${encodeURIComponent(`https://www.reddit.com/r/${subreddit}/hot.json?limit=50&raw_json=1`)}`
  ];

  let lastError = null;
  let rawData = null;

  for (const url of endpoints) {
    try {
      const response = await fetch(url, {
        headers: {
          "Accept": "application/json"
        }
      });

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error(`Subreddit "r/${subreddit}" does not exist or has been banned.`);
        }
        if (response.status === 403) {
          throw new Error(`Subreddit "r/${subreddit}" is private or restricted.`);
        }
        if (response.status === 429) {
          throw new Error("Reddit rate limit reached. Please wait a few seconds and try again.");
        }
        continue;
      }

      const json = await response.json();
      if (json && json.data && Array.isArray(json.data.children) && json.data.children.length > 0) {
        rawData = json;
        break;
      }
    } catch (err) {
      lastError = err;
    }
  }

  if (!rawData || !rawData.data || !rawData.data.children) {
    throw lastError || new Error(`Unable to fetch posts from "r/${subreddit}". Check the name and try again.`);
  }

  // Parse and normalize post objects
  const children = rawData.data.children;
  const posts = children.map(child => {
    const p = child.data;
    return {
      id: p.id,
      title: p.title || "Untitled Post",
      author: p.author || "[deleted]",
      score: p.score || 0,
      upvote_ratio: p.upvote_ratio || 1.0,
      num_comments: p.num_comments || 0,
      permalink: `https://www.reddit.com${p.permalink}`,
      url: p.url,
      created_utc: p.created_utc || Math.floor(Date.now() / 1000),
      flair: p.link_flair_text || null,
      thumbnail: p.thumbnail && p.thumbnail.startsWith("http") ? p.thumbnail : null,
      is_video: Boolean(p.is_video),
      over_18: Boolean(p.over_18),
      stickied: Boolean(p.stickied),
      subreddit: p.subreddit || subreddit
    };
  });

  return {
    subreddit,
    posts: posts.slice(0, 50),
    fetchedAt: new Date().toISOString()
  };
}
