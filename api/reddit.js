/**
 * Vercel Serverless Function: /api/reddit
 * Fetches Reddit hot posts directly from the backend server (bypassing browser CORS).
 */

export default async function handler(req, res) {
  // Enable CORS headers for the serverless endpoint
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { subreddit = 'technology', limit = 50 } = req.query;
  const cleanSub = String(subreddit).replace(/^\/?r\//i, '').trim();

  try {
    const redditUrl = `https://www.reddit.com/r/${cleanSub}/hot.json?limit=${limit}&raw_json=1`;
    const response = await fetch(redditUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36 SubredditVibeCheck/1.0',
        'Accept': 'application/json'
      }
    });

    if (!response.ok) {
      return res.status(response.status).json({
        error: `Reddit responded with status ${response.status}`
      });
    }

    const data = await response.json();
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Failed to fetch from Reddit backend' });
  }
}
