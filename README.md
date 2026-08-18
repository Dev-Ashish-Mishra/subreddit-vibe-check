# 🔮 The Subreddit Vibe Check

An interactive web application that fetches the top 50 "Hot" posts from any Reddit community and performs client-side sentiment analysis to determine the community's overall vibe, emotional triggers, and mood distribution.

Built for the **Full Stack Developer Internship** take-home assignment.

---

## ✨ Features

- **50 Hot Posts Extraction**: Connects directly to Reddit's `/r/{subreddit}/hot` endpoint with fallback routing and rate-limit resilience.
- **Client-Side NLP Sentiment Engine**: 
  - AFINN-165 valence dictionary + modern Reddit/Internet slang + Emoji polarity weighting.
  - Negation handling (e.g. *"not great"* correctly flipped) and intensifier scaling (e.g. *"extremely good"*).
  - VADER-style compound sentiment normalization yielding an intuitive **0 to 100 Vibe Score**.
- **Interactive Dashboard**:
  - **Vibe Index Gauge**: Visual circular gauge with status badges and qualitative mood verdicts.
  - **Sentiment Distribution**: Breakdown of % Positive, % Neutral, and % Negative posts with progress visualizer.
  - **Peak Vibe Highlights**: Side-by-side comparison of the Most Positive vs. Most Critical discussions.
  - **Key Sentiment Triggers**: Extracted keywords and emotion tags (Wholesome, Hype, Cynical, Curious).
  - **Interactive 50-Post Feed**: Filter by sentiment, sort by rank/upvotes/comments/vibe, and search by keywords.
- **Export & Share**: One-click summary markdown report generator.
- **Design**: Responsive, dark-mode design system with HSL tokens and smooth micro-interactions.

---

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite
- **Styling**: Vanilla CSS (Custom Design System with HSL tokens)
- **Icons & Effects**: Lucide React, Canvas Confetti
- **Sentiment Analysis**: Client-side Lexicon-based NLP Analyzer

---

## 🚀 Getting Started

### 1. Clone & Install
```bash
git clone <your-repo-url>
cd subreddit-vibe-check
npm install
```

### 2. Run Locally
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Build for Production
```bash
npm run build
```

---

## 📋 Take-Home Assignment Submission Checklist

- [x] **Reddit Data Fetching**: Input / select subreddit and fetch top 50 Hot posts.
- [x] **Sentiment Analysis**: Client-side NLP analysis on titles of all 50 posts.
- [x] **Dashboard UI**: Visual vibe score, distribution, top posts, and interactive post list.
- [x] **Production Ready**: Build validated with 0 errors.

---

*Created with ❤️ for the Full Stack Developer Internship.*
