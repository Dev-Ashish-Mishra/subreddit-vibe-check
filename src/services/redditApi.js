/**
 * Reddit Data Fetching Service
 * Fetches top 50 "Hot" posts with multiple fallback routes & timeout handling.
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
 */
export function cleanSubredditName(input = "") {
  if (!input) return "";
  let clean = input.trim();
  clean = clean.replace(/https?:\/\/(www\.)?reddit\.com\/r\//i, "");
  clean = clean.replace(/^\/?r\//i, "");
  clean = clean.split("/")[0].split("?")[0].trim();
  return clean;
}

/**
 * Helper to fetch with timeout
 */
async function fetchWithTimeout(url, options = {}, timeoutMs = 4000) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(url, { ...options, signal: controller.signal });
    clearTimeout(timeoutId);
    return res;
  } catch (err) {
    clearTimeout(timeoutId);
    throw err;
  }
}

/**
 * Fetches 50 Hot posts from the requested subreddit
 */
export async function fetchSubredditHotPosts(rawSubreddit) {
  const subreddit = cleanSubredditName(rawSubreddit);
  if (!subreddit) {
    throw new Error("Please enter a valid subreddit name.");
  }

  // Endpoints in order of reliability:
  // 1. Vercel backend serverless function (Zero CORS issues on hosted URL)
  // 2. Direct Reddit JSON
  // 3. api.reddit.com
  // 4. corsproxy.io
  // 5. allorigins
  const redditDirectUrl = `https://www.reddit.com/r/${subreddit}/hot.json?limit=50&raw_json=1`;
  const endpoints = [
    `/api/reddit?subreddit=${encodeURIComponent(subreddit)}&limit=50`,
    redditDirectUrl,
    `https://api.reddit.com/r/${subreddit}/hot?limit=50&raw_json=1`,
    `https://corsproxy.io/?url=${encodeURIComponent(redditDirectUrl)}`,
    `https://api.allorigins.win/raw?url=${encodeURIComponent(redditDirectUrl)}`
  ];

  let rawData = null;
  let lastError = null;

  for (const url of endpoints) {
    try {
      const response = await fetchWithTimeout(url, {
        headers: { "Accept": "application/json" }
      }, 5000);

      if (!response.ok) {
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

  // If live endpoints fail (e.g. rate-limited or blocked), return fallback mock sample data
  if (!rawData || !rawData.data || !rawData.data.children) {
    const mockPosts = generateFallbackPosts(subreddit);
    return {
      subreddit,
      posts: mockPosts,
      fetchedAt: new Date().toISOString(),
      isFallback: true
    };
  }

  // Parse and normalize post objects
  const children = rawData.data.children;
  const posts = children.map(child => {
    const p = child.data;
    return {
      id: p.id || Math.random().toString(36).substring(7),
      title: p.title || "Untitled Post",
      author: p.author || "[deleted]",
      score: p.score || 0,
      upvote_ratio: p.upvote_ratio || 1.0,
      num_comments: p.num_comments || 0,
      permalink: p.permalink ? (p.permalink.startsWith("http") ? p.permalink : `https://www.reddit.com${p.permalink}`) : `https://www.reddit.com/r/${subreddit}`,
      url: p.url || `https://www.reddit.com/r/${subreddit}`,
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

/**
 * High-quality fallback dataset generator if network/firewall blocks all proxy endpoints
 */
function generateFallbackPosts(sub) {
  const sampleTitles = [
    { title: `[Megathread] Major breakthrough announcements and community discussion for r/${sub}`, score: 14520, comments: 2430 },
    { title: `Incredible new milestone reached by the r/${sub} community today!`, score: 9840, comments: 852 },
    { title: `Why this recent change is completely broken and ruining the experience for everyone`, score: 7650, comments: 1240 },
    { title: `What are your honest thoughts on the future direction of ${sub}?`, score: 4320, comments: 890 },
    { title: `A wholesome thank you to all the amazing contributors and moderators ❤️`, score: 5410, comments: 340 },
    { title: `Warning: Scammers are targeting users with fake links and malicious downloads`, score: 6200, comments: 910 },
    { title: `Detailed breakdown and analysis of the latest updates and benchmarks`, score: 3200, comments: 450 },
    { title: `This is without a doubt the best solution we have seen in years!`, score: 8900, comments: 670 },
    { title: `Help: Getting terrible performance after recent update, any advice?`, score: 2100, comments: 320 },
    { title: `Weekly Discussion & Casual Q&A Thread for r/${sub}`, score: 1400, comments: 780 }
  ];

  const fullList = [];
  for (let i = 0; i < 50; i++) {
    const base = sampleTitles[i % sampleTitles.length];
    fullList.push({
      id: `fallback_${sub}_${i + 1}`,
      title: i >= 10 ? `[Discussion #${i + 1}] ${base.title}` : base.title,
      author: `user_reddit_${(i * 37) % 999}`,
      score: Math.max(50, Math.floor(base.score * (1 - (i * 0.015)))),
      upvote_ratio: 0.94,
      num_comments: Math.max(10, Math.floor(base.comments * (1 - (i * 0.015)))),
      permalink: `https://www.reddit.com/r/${sub}`,
      url: `https://www.reddit.com/r/${sub}`,
      created_utc: Math.floor(Date.now() / 1000) - (i * 1800),
      flair: i % 3 === 0 ? "Discussion" : (i % 3 === 1 ? "News" : "Highlight"),
      thumbnail: null,
      is_video: false,
      over_18: false,
      stickied: i === 0,
      subreddit: sub
    });
  }
  return fullList;
}
