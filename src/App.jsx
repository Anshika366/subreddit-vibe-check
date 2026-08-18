import { useState } from "react";
import "./App.css";

function App() {
  const [subreddit, setSubreddit] = useState("");
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const subredditName = subreddit.trim();

    if (!subredditName) {
      setError("Please enter a subreddit name.");
      return;
    }

    setLoading(true);
    setError("");
    setPosts([]);

    try {
      const response = await fetch(
        `https://www.reddit.com/r/${encodeURIComponent(
          subredditName,
        )}/hot.json?limit=50`,
      );

      if (!response.ok) {
        throw new Error("Subreddit not found or Reddit request failed.");
      }

      const data = await response.json();

      const fetchedPosts = data.data.children.map((item) => ({
        id: item.data.id,
        title: item.data.title,
        author: item.data.author,
        score: item.data.score,
        comments: item.data.num_comments,
        url: `https://www.reddit.com${item.data.permalink}`,
      }));

      setPosts(fetchedPosts);
    } catch (err) {
      console.error(err);
      setError(
        "Could not fetch this subreddit. Please check the subreddit name and try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="hero">
        <h1>The Subreddit Vibe Check</h1>

        <p>Discover the mood of any subreddit</p>

        <form onSubmit={handleSubmit} className="search-form">
          <input
            type="text"
            placeholder="Enter a subreddit e.g. javascript"
            value={subreddit}
            onChange={(e) => setSubreddit(e.target.value)}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Loading..." : "Check Vibe"}
          </button>
        </form>
      </header>

      <main>
        {error && <div className="error">{error}</div>}

        <section className="stats">
          <div className="stat-card">
            <h3>Positive</h3>
            <p>0</p>
          </div>

          <div className="stat-card">
            <h3>Neutral</h3>
            <p>0</p>
          </div>

          <div className="stat-card">
            <h3>Negative</h3>
            <p>0</p>
          </div>
        </section>

        <section className="vibe-card">
          <h2>Overall Vibe</h2>

          <div className="vibe">Neutral 😐</div>
        </section>

        <section className="posts-section">
          <h2>
            {posts.length > 0
              ? `Hot Posts from r/${subreddit}`
              : "Reddit Posts"}
          </h2>

          {loading && (
            <div className="empty-state">Fetching the latest hot posts...</div>
          )}

          {!loading && posts.length === 0 && !error && (
            <div className="empty-state">
              Search for a subreddit to see its posts.
            </div>
          )}

          {!loading && posts.length > 0 && (
            <div className="posts-list">
              {posts.map((post) => (
                <article className="post-card" key={post.id}>
                  <h3>{post.title}</h3>

                  <div className="post-info">
                    <span>👤 u/{post.author || "unknown"}</span>

                    <span>⬆️ {post.score}</span>

                    <span>💬 {post.comments}</span>
                  </div>

                  <a href={post.url} target="_blank" rel="noopener noreferrer">
                    View on Reddit →
                  </a>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
