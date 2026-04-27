import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { BLOG_POSTS } from "./BlogPage";
import "./BlogPostPage.css";

export default function BlogPostPage({ postId, navigate }) {
  const { user } = useContext(AuthContext);
  const post = BLOG_POSTS.find((p) => p.id === postId) || BLOG_POSTS[0];

  const [comments, setComments] = useState([
    {
      id: 1,
      username: "janedoe",
      displayName: "Jane Doe",
      avatar: "JD",
      text: "This really resonated with me. The point about complacency is spot on.",
      date: "Apr 21, 2026",
    },
    {
      id: 2,
      username: "techblogger",
      displayName: "Tech Blogger",
      avatar: "TB",
      text: "Great read. I think the piano analogy is perfect — the tool serves the musician, not the other way around.",
      date: "Apr 22, 2026",
    },
  ]);
  const [commentText, setCommentText] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    const newComment = {
      id: Date.now(),
      username: user.username,
      displayName: user.displayName,
      avatar: user.avatar,
      text: commentText.trim(),
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    };
    setComments((prev) => [...prev, newComment]);
    setCommentText("");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="post-page">
      {/* Back */}
      <div className="post-back-bar">
        <div className="post-back-inner">
          <button className="post-back-btn" onClick={() => navigate("blog")}>
            ← Back to Journal
          </button>
        </div>
      </div>

      {/* Article Header */}
      <header className="post-hero">
        <div className="post-hero-inner">
          <div className="post-tag-row">
            <span className="post-hero-tag">{post.tag}</span>
            <span className="post-hero-date">{post.date}</span>
          </div>
          <h1 className="post-hero-title">{post.title}</h1>
          <p className="post-hero-excerpt">{post.excerpt}</p>
          <div className="post-author-row">
            <div className="post-author-avatar">
              {post.author
                .split(" ")
                .map((w) => w[0])
                .join("")}
            </div>
            <div className="post-author-info">
              <span className="post-author-name">{post.author}</span>
              <span className="post-author-meta">{post.readTime}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Article Body */}
      <div className="post-content-wrap">
        <div className="post-content">
          {post.content.split("\n\n").map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        {/* Divider */}
        <div className="post-divider">
          <span className="divider-line" />
          <span className="divider-mark">✦</span>
          <span className="divider-line" />
        </div>

        {/* Comments Section */}
        <section className="comments-section">
          <h2 className="comments-title">
            Discussion <span className="comments-count">{comments.length}</span>
          </h2>

          {/* Existing Comments */}
          <div className="comments-list">
            {comments.map((c) => (
              <div key={c.id} className="comment-card">
                <div className="comment-avatar">{c.avatar}</div>
                <div className="comment-body">
                  <div className="comment-meta">
                    <span className="comment-author">{c.displayName}</span>
                    <span className="comment-date">{c.date}</span>
                  </div>
                  <p className="comment-text">{c.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Comment Box — conditional on login */}
          {user ? (
            <form className="comment-form" onSubmit={handleSubmit}>
              <div className="comment-form-header">
                <div className="comment-avatar">{user.avatar}</div>
                <span className="comment-form-label">
                  Commenting as <strong>{user.displayName}</strong>
                </span>
              </div>
              <textarea
                className="comment-textarea"
                placeholder="Share your thoughts..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                rows={4}
              />
              <div className="comment-form-footer">
                {submitted && (
                  <span className="comment-success">✓ Comment posted!</span>
                )}
                <button
                  type="submit"
                  className="comment-submit"
                  disabled={!commentText.trim()}
                >
                  Post Comment
                </button>
              </div>
            </form>
          ) : (
            <div className="comment-login-prompt">
              <div className="prompt-icon">✦</div>
              <h3>Join the conversation</h3>
              <p>
                You need to be signed in to leave a comment. Share your thoughts
                with the Inkwell community.
              </p>
              <button
                className="prompt-login-btn"
                onClick={() => navigate("login")}
              >
                Sign In to Comment
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
