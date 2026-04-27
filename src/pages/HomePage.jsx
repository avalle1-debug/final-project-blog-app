import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import "./HomePage.css";

const FEATURED = [
  {
    id: 1,
    tag: "Technology",
    title: "The Future of Human-AI Collaboration",
    excerpt:
      "How artificial intelligence is reshaping the way we think, create, and connect with one another.",
    readTime: "5 min read",
  },
  {
    id: 2,
    tag: "Culture",
    title: "Why Deep Reading is a Radical Act",
    excerpt:
      "In an age of infinite scroll and dopamine loops, choosing to sit with a book is quietly rebellious.",
    readTime: "7 min read",
  },
  {
    id: 3,
    tag: "Design",
    title: "The Grammar of Visual Silence",
    excerpt:
      "White space isn't empty — it's the breath that gives meaning to everything around it.",
    readTime: "4 min read",
  },
];

export default function HomePage({ navigate }) {
  const { user } = useContext(AuthContext);

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg">
          <div className="orb orb-1" />
          <div className="orb orb-2" />
          <div className="noise" />
        </div>
        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="eyebrow-line" />
            <span>A Journal of Ideas</span>
            <span className="eyebrow-line" />
          </div>
          <h1 className="hero-title">
            Where Words
            <br />
            <em>Find Their Shape</em>
          </h1>
          <p className="hero-sub">
            Inkwell is a space for curious minds — long-form essays, sharp
            opinions, and stories worth sitting with. No algorithms. No noise.
            Just writing.
          </p>
          <div className="hero-cta">
            <button className="btn-primary" onClick={() => navigate("blog")}>
              Explore Blog
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            {!user && (
              <button
                className="btn-secondary"
                onClick={() => navigate("login")}
              >
                Sign In to Comment
              </button>
            )}
            {user && (
              <div className="hero-welcome">
                Welcome back, <strong>{user.displayName}</strong> ✦
              </div>
            )}
          </div>
        </div>

        <div className="hero-scroll-hint">
          <span>Scroll</span>
          <div className="scroll-line" />
        </div>
      </section>

      {/* Featured */}
      <section className="featured">
        <div className="section-header">
          <h2 className="section-title">Featured Essays</h2>
          <button className="see-all" onClick={() => navigate("blog")}>
            See all →
          </button>
        </div>
        <div className="featured-grid">
          {FEATURED.map((post, i) => (
            <article
              key={post.id}
              className={`featured-card ${i === 0 ? "card-large" : ""}`}
              onClick={() => navigate("post", post.id)}
            >
              <div className="card-tag">{post.tag}</div>
              <h3 className="card-title">{post.title}</h3>
              <p className="card-excerpt">{post.excerpt}</p>
              <div className="card-footer">
                <span className="read-time">{post.readTime}</span>
                <span className="read-link">Read →</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner">
        <div className="cta-inner">
          <div className="cta-deco">✦ ✦ ✦</div>
          <h2>Join the Conversation</h2>
          <p>
            Sign in to leave comments, engage with writers, and become part of
            the Inkwell community.
          </p>
          {!user ? (
            <button className="btn-primary" onClick={() => navigate("login")}>
              Create Account / Sign In
            </button>
          ) : (
            <button className="btn-primary" onClick={() => navigate("blog")}>
              Start Reading
            </button>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <span className="brand-text-footer">✦ Inkwell</span>
        <span>A place for ideas that matter.</span>
      </footer>
    </div>
  );
}
