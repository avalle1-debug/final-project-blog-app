import "./BlogPage.css";

export const BLOG_POSTS = [
  {
    id: 1,
    tag: "Technology",
    title: "The Future of Human-AI Collaboration",
    author: "Alex Writer",
    date: "April 20, 2026",
    readTime: "5 min read",
    excerpt:
      "How artificial intelligence is reshaping the way we think, create, and connect with one another. The relationship between human cognition and machine intelligence grows more intertwined each day.",
    content: `Artificial intelligence is no longer a distant promise — it's an active collaborator in how we work, create, and make decisions. The question we should be asking isn't whether AI will change things, but how we choose to shape that change.

The most compelling vision isn't one where AI replaces humans, but where it amplifies what we do best. Writing is a perfect example. A writer using an AI assistant isn't diminished — they're freed from the friction of first drafts, leaving more energy for the ideas that truly matter.

What makes this moment unique is the speed of adoption. We're witnessing entire industries renegotiate what "skilled work" means. Designers, developers, researchers — all finding that the ceiling of what one person can accomplish has dramatically risen.

The risk, of course, is complacency. When a tool can do something for you, it's tempting to let it. But the writers and makers thriving in this environment treat AI as an instrument, not a replacement — the same way a pianist treats a piano.

The future belongs to those who remain curious, who use new tools without losing their own voice, and who ask the questions that machines cannot yet formulate.`,
  },
  {
    id: 2,
    tag: "Culture",
    title: "Why Deep Reading is a Radical Act",
    author: "Jane Doe",
    date: "April 18, 2026",
    readTime: "7 min read",
    excerpt:
      "In an age of infinite scroll and dopamine loops, choosing to sit with a book is quietly rebellious. There's power in the long read.",
    content: `There is something almost countercultural about sitting with a book for three uninterrupted hours. No notifications. No feed refresh. Just the sustained attention of following an idea wherever it leads.

We've built digital environments that reward the quick glance — the skimmable, the shareable, the snackable. And we've slowly trained ourselves to be impatient with anything that asks more. Long-form reading now feels like resistance.

But the costs are real. Deep reading develops what researchers call "slow thinking" — the kind that forms analogies, asks why, and sits with ambiguity. It's not just about information intake; it's about how the brain builds the scaffolding for complex thought.

The paradox is that we live in an era of unprecedented access to writing. Every library in history is essentially available online. And yet the average reading depth — the time spent, the annotations made, the ideas revisited — has declined.

The radical act isn't dramatic. It's closing the browser. It's choosing the long essay over the thread. It's letting a sentence be difficult. In doing so, you're protecting something that may be harder to rebuild than we think.`,
  },
  {
    id: 3,
    tag: "Design",
    title: "The Grammar of Visual Silence",
    author: "Tech Blogger",
    date: "April 15, 2026",
    readTime: "4 min read",
    excerpt:
      "White space isn't empty — it's the breath that gives meaning to everything around it. Good design knows what to leave out.",
    content: `Look at any great poster, any book cover that stopped you mid-stride, any interface you've found yourself reluctant to close. Somewhere in each of them, there's space doing the work.

White space — or negative space, if we're being precise — is the most misunderstood resource in visual design. Clients ask to fill it. Junior designers feel the urge to justify it. And yet the masters treat it as the primary material.

Think of the pause in music. A note means nothing without the silence that follows it. The same logic applies to typography, to layout, to the way a margin holds a column of text. The eye needs somewhere to rest in order to pay attention.

The instinct to fill space comes from anxiety — the fear that emptiness looks unfinished, or worse, like nothing was done. But restraint is its own form of skill. Knowing what not to include is harder than adding more.

When you encounter a beautifully spaced layout, you might not notice the space at all. You notice that the words feel important. That the image breathes. That you want to stay. That's white space working at its best — invisible, structural, essential.`,
  },
  {
    id: 4,
    tag: "Writing",
    title: "On Finding Your Voice on the Page",
    author: "Alex Writer",
    date: "April 12, 2026",
    readTime: "6 min read",
    excerpt:
      "Voice isn't something you find once and keep. It's something you practice, lose, and rediscover — usually in the middle of a sentence you didn't plan.",
    content: `Voice is the most personal thing a writer has, and the hardest to locate on demand. Ask a writer to describe their voice and they'll probably fumble. Ask them to write, and it appears — or doesn't.

The myth is that voice is innate, that it either arrives fully-formed or not at all. The truth is messier and more hopeful: voice is developed through accumulation. Every sentence you write, even the ones you delete, is practice. The voice you have at forty was built on everything you wrote at twenty.

What confuses beginners is that they're trying to sound like themselves before they know who that is on the page. They imitate writers they admire — which is not a mistake. Imitation is how we learn. The trick is staying in that phase long enough to internalize what you love about a voice, then shedding the surface so what emerges is yours.

Voice is also deeply connected to reading. The writers you inhabit, the sentences you let loop through your head — they become part of your instrument. A narrow reading diet tends to produce a narrow range.

Most practically: voice emerges when you stop performing and start thinking on the page. When you trust that an odd observation is worth including, that an unusual word fits better than the obvious one, that your instinct matters.`,
  },
];

export default function BlogPage({ navigate }) {
  return (
    <div className="blog-page">
      <div className="blog-header">
        <div className="blog-header-inner">
          <div className="blog-eyebrow">
            <span className="eyebrow-line" />
            <span>All Essays</span>
            <span className="eyebrow-line" />
          </div>
          <h1 className="blog-title">The Inkwell Journal</h1>
          <p className="blog-desc">
            Ideas worth reading, stories worth sitting with.
          </p>
        </div>
      </div>

      <div className="blog-list">
        {BLOG_POSTS.map((post, i) => (
          <article
            key={post.id}
            className="blog-list-item"
            onClick={() => navigate("post", post.id)}
          >
            <div className="post-meta">
              <span className="post-tag">{post.tag}</span>
              <span className="post-date">{post.date}</span>
            </div>
            <div className="post-body">
              <div className="post-text">
                <h2 className="post-list-title">{post.title}</h2>
                <p className="post-list-excerpt">{post.excerpt}</p>
                <div className="post-footer-meta">
                  <span className="post-author">By {post.author}</span>
                  <span className="dot">·</span>
                  <span className="post-read">{post.readTime}</span>
                </div>
              </div>
              <div className="post-number">
                <span>{String(i + 1).padStart(2, "0")}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
