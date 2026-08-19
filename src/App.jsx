import { useState } from "react";
import Sentiment from "sentiment";
import "./App.css";

const sentiment = new Sentiment();

function App() {
  const [subreddit, setSubreddit] = useState("");
  const [posts, setPosts] = useState([]);

  const [positiveCount, setPositiveCount] = useState(0);
  const [neutralCount, setNeutralCount] = useState(0);
  const [negativeCount, setNegativeCount] = useState(0);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isDemo, setIsDemo] = useState(false);

  const analyzeTitle = (title) => {
    const result = sentiment.analyze(title);

    if (result.score > 0) {
      return {
        label: "Positive",
        emoji: "😊",
      };
    }

    if (result.score < 0) {
      return {
        label: "Negative",
        emoji: "😞",
      };
    }

    return {
      label: "Neutral",
      emoji: "😐",
    };
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const cleanSubreddit = subreddit.trim().replace(/^r\//i, "");

    if (!cleanSubreddit) {
      setError("Please enter a subreddit name.");
      return;
    }

    setLoading(true);
    setError("");
    setPosts([]);

    try {
      const response = await fetch(
        `http://localhost:5000/api/reddit/hot?subreddit=${encodeURIComponent(
          cleanSubreddit,
        )}`,
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Could not fetch subreddit.");
      }

      setIsDemo(data.demo === true);

      const analyzedPosts = data.posts.map((post) => {
        const analysis = analyzeTitle(post.title);

        return {
          ...post,
          sentiment: analysis.label,
          emoji: analysis.emoji,
        };
      });

      setPosts(analyzedPosts);

      setPositiveCount(
        analyzedPosts.filter((post) => post.sentiment === "Positive").length,
      );

      setNeutralCount(
        analyzedPosts.filter((post) => post.sentiment === "Neutral").length,
      );

      setNegativeCount(
        analyzedPosts.filter((post) => post.sentiment === "Negative").length,
      );
    } catch (error) {
      console.error(error);

      setError(error.message || "Could not fetch this subreddit.");
    } finally {
      setLoading(false);
    }
  };

  const total = posts.length;

  const positivePercentage =
    total > 0 ? Math.round((positiveCount / total) * 100) : 0;

  const neutralPercentage =
    total > 0 ? Math.round((neutralCount / total) * 100) : 0;

  const negativePercentage =
    total > 0 ? Math.round((negativeCount / total) * 100) : 0;

  let overallVibe = {
    text: "Waiting",
    emoji: "🔎",
  };

  if (total > 0) {
    if (positiveCount >= neutralCount && positiveCount >= negativeCount) {
      overallVibe = {
        text: "Positive",
        emoji: "😊",
      };
    } else if (negativeCount >= positiveCount) {
      overallVibe = {
        text: "Negative",
        emoji: "😞",
      };
    } else {
      overallVibe = {
        text: "Neutral",
        emoji: "😐",
      };
    }
  }

  return (
    <div className="app">
      <header className="hero">
        <div className="hero-inner">
          <div className="eyebrow">THE COMMUNITY SENTIMENT DASHBOARD</div>

          <h1>The Subreddit Vibe Check</h1>

          <p className="hero-description">
            Discover the mood behind the hottest conversations in any subreddit.
          </p>

          <form className="search-form" onSubmit={handleSubmit}>
            <label htmlFor="subreddit">Enter a subreddit</label>

            <div className="search-container">
              <input
                id="subreddit"
                name="subreddit"
                type="text"
                value={subreddit}
                placeholder="e.g. javascript"
                onChange={(event) => setSubreddit(event.target.value)}
              />

              <button type="submit" disabled={loading}>
                {loading ? "Analyzing..." : "Check Vibe"}
              </button>
            </div>
          </form>
        </div>
      </header>

      <main className="dashboard">
        {isDemo && (
          <div className="demo-banner">
            <div className="demo-icon">ℹ</div>

            <div>
              <strong>Demo Mode</strong>

              <p>
                Reddit Data API access is currently pending. The dashboard is
                using clearly labelled sample posts to demonstrate the sentiment
                analysis and interface.
              </p>
            </div>
          </div>
        )}

        {error && <div className="error-message">{error}</div>}

        <section className="stats-grid">
          <div className="stat-card vibe-card">
            <span className="stat-label">Overall Vibe</span>

            <div className="vibe">
              <span className="vibe-emoji">{overallVibe.emoji}</span>

              <div>
                <h2>{overallVibe.text}</h2>

                <p>
                  {total > 0
                    ? `Based on ${total} analyzed titles`
                    : "Search a subreddit to begin"}
                </p>
              </div>
            </div>
          </div>

          <div className="stat-card">
            <span className="stat-label">Posts Analyzed</span>

            <strong className="stat-number">{total}</strong>

            <span className="stat-caption">Hot posts</span>
          </div>

          <div className="stat-card">
            <span className="stat-label">Positive</span>

            <strong className="stat-number positive">{positiveCount}</strong>

            <span className="stat-caption">{positivePercentage}% of posts</span>
          </div>

          <div className="stat-card">
            <span className="stat-label">Negative</span>

            <strong className="stat-number negative">{negativeCount}</strong>

            <span className="stat-caption">{negativePercentage}% of posts</span>
          </div>
        </section>

        <section className="panel">
          <div className="panel-header">
            <div>
              <span className="section-label">SENTIMENT ANALYSIS</span>

              <h2>Community mood</h2>
            </div>
          </div>

          <div className="sentiment-grid">
            <div className="sentiment-item">
              <div className="sentiment-title">
                <span>😊 Positive</span>
                <strong>{positivePercentage}%</strong>
              </div>

              <div className="progress">
                <div
                  className="progress-positive"
                  style={{
                    width: `${positivePercentage}%`,
                  }}
                />
              </div>
            </div>

            <div className="sentiment-item">
              <div className="sentiment-title">
                <span>😐 Neutral</span>
                <strong>{neutralPercentage}%</strong>
              </div>

              <div className="progress">
                <div
                  className="progress-neutral"
                  style={{
                    width: `${neutralPercentage}%`,
                  }}
                />
              </div>
            </div>

            <div className="sentiment-item">
              <div className="sentiment-title">
                <span>😞 Negative</span>
                <strong>{negativePercentage}%</strong>
              </div>

              <div className="progress">
                <div
                  className="progress-negative"
                  style={{
                    width: `${negativePercentage}%`,
                  }}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="panel">
          <div className="panel-header">
            <div>
              <span className="section-label">HOT POSTS</span>

              <h2>
                {subreddit
                  ? `r/${subreddit.replace(/^r\//i, "")}`
                  : "Reddit Posts"}
              </h2>
            </div>

            {total > 0 && <span className="post-count">{total} posts</span>}
          </div>

          {loading && (
            <div className="empty-state">
              <div className="spinner" />

              <p>Fetching posts and analyzing sentiment...</p>
            </div>
          )}

          {!loading && total === 0 && !error && (
            <div className="empty-state">
              <span className="empty-icon">🔍</span>

              <h3>Check a subreddit</h3>

              <p>Enter a subreddit above to analyze its hottest posts.</p>
            </div>
          )}

          {!loading && total > 0 && (
            <div className="posts">
              {posts.map((post, index) => (
                <article className="post" key={post.id}>
                  <div className="rank">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div className="post-main">
                    <h3>{post.title}</h3>

                    <div className="post-meta">
                      <span>u/{post.author}</span>

                      <span>↑ {post.score}</span>

                      <span>💬 {post.comments}</span>
                    </div>

                    <div className="post-bottom">
                      <span
                        className={`sentiment ${post.sentiment.toLowerCase()}`}
                      >
                        {post.emoji} {post.sentiment}
                      </span>

                      <a
                        href={post.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View subreddit →
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer>
        <p>The Subreddit Vibe Check</p>

        <span>React · Vite · Express · Client-side Sentiment Analysis</span>
      </footer>
    </div>
  );
}

export default App;
