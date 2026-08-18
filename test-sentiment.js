import { analyzeTitleSentiment, aggregateSubredditVibe } from './src/utils/sentiment.js';

console.log("=== Testing Subreddit Vibe Sentiment Engine ===");

const testTitles = [
  "This is the most wholesome and incredible community, thank you all!",
  "Cat rescued from tree finds loving family after 3 years ❤️🐱",
  "NVIDIA announces new breakthrough AI chip architecture",
  "Game developers scammed players with fake trailer and broken game",
  "Terrible customer service, worst product I have ever bought",
  "Is there a way to optimize React rendering with useMemo?",
  "This update is not good at all, completely ruined the gameplay"
];

testTitles.forEach((t) => {
  const res = analyzeTitleSentiment(t);
  console.log(`\nTitle: "${t}"`);
  console.log(`  -> Vibe Score: ${res.vibeScore}/100 | Category: ${res.category} ${res.emoji}`);
  console.log(`  -> Polarity: ${res.compound} | Emotion: ${res.emotionTags.join(', ')}`);
});

const mockPosts = testTitles.map((title, i) => ({
  id: `post_${i}`,
  title,
  author: `user_${i}`,
  score: (i + 1) * 150,
  num_comments: (i + 1) * 20,
  permalink: `https://reddit.com/r/test/${i}`,
  created_utc: Math.floor(Date.now() / 1000)
}));

const agg = aggregateSubredditVibe(mockPosts);
console.log("\n=== Aggregated Vibe Check Test Result ===");
console.log(`Overall Vibe Score: ${agg.overallVibeScore}/100 (${agg.overallEmoji} ${agg.overallCategory})`);
console.log(`Percentages: ${JSON.stringify(agg.percentages)}`);
console.log(`Verdict: ${agg.vibeVerdict}`);
console.log("Most Positive Post:", agg.mostPositivePost?.title);
console.log("Most Negative Post:", agg.mostNegativePost?.title);
console.log("Top Keywords:", agg.topKeywords.map(k => `${k.word} (${k.count})`).join(', '));
