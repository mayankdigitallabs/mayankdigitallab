import Link from "next/link";
import { getAllBlogPosts, type BlogPost } from "@/data/blogs";
import { CopyLinkButton } from "@/components/CopyLinkButton";
import { ViewCounter } from "@/components/ViewCounter";
import { siteConfig } from "@/data/site";
import { getCoverImage } from "@/lib/coverImages";

function formatDate(d: string): string {
  return new Date(d).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

interface Props {
  post: BlogPost;
  html: string;
}

/* ─────────────────────────────────────────────
   BlogPostLayout: wraps every single blog post
   with sidebar + social share + related posts
───────────────────────────────────────────── */
export function BlogPostLayout({ post, html }: Props) {
  const allPosts = getAllBlogPosts();

  /* Categories with counts */
  const categoryCounts = Array.from(
    allPosts.reduce((map, p) => {
      map.set(p.category, (map.get(p.category) ?? 0) + 1);
      return map;
    }, new Map<string, number>())
  ).sort((a, b) => b[1] - a[1]);

  /* Recent posts (exclude current, newest first) */
  const recentPosts = allPosts
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 4);

  /* Related posts (same category first, then others) */
  const relatedPosts = [
    ...allPosts.filter(
      (p) => p.slug !== post.slug && p.category === post.category
    ),
    ...allPosts.filter(
      (p) => p.slug !== post.slug && p.category !== post.category
    ),
  ].slice(0, 3);

  const postUrl = `${siteConfig.domain}/blog/${post.slug}`;
  const shareUrl = encodeURIComponent(postUrl);
  const shareText = encodeURIComponent(post.title);

  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Instrument+Sans:wght@400;500;600;700&family=DM+Mono:wght@400;500&display=swap');

    /* ── Layout ── */
    .bpl-wrap { background: #faf6ee; min-height: 100vh; font-family: 'Instrument Sans', system-ui, sans-serif; }
    .bpl-grid {
      display: grid;
      grid-template-columns: 1fr 284px;
      gap: 36px;
      max-width: 1180px;
      margin: 0 auto;
      padding: 0 24px 60px;
      align-items: start;
    }
    @media (max-width: 960px) {
      .bpl-grid { grid-template-columns: 1fr; }
      .bpl-sidebar { order: -1; }
    }

    /* ── Sidebar ── */
    .bpl-sidebar-sticky { position: sticky; top: 88px; display: flex; flex-direction: column; gap: 18px; }
    .bpl-sidebar-card {
      background: #ffffff;
      border: 1px solid #e8dfd4;
      border-radius: 14px;
      padding: 22px;
    }
    .bpl-sidebar-title {
      font-family: 'DM Mono', monospace;
      font-size: 10px;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: #d4820a;
      margin-bottom: 16px;
      display: block;
    }

    /* Category items */
    .bpl-cat-link {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 9px 12px;
      border-radius: 8px;
      text-decoration: none !important;
      color: #2a221a;
      font-size: 13px;
      font-weight: 500;
      transition: background 0.15s, color 0.15s;
      margin-bottom: 3px;
    }
    .bpl-cat-link:hover { background: rgba(212,130,10,0.09); color: #d4820a; }
    .bpl-cat-link.bpl-cat-active { background: rgba(212,130,10,0.13); color: #d4820a; font-weight: 700; }
    .bpl-cat-count {
      font-family: 'DM Mono', monospace;
      font-size: 10px;
      background: rgba(212,130,10,0.1);
      color: #d4820a;
      border-radius: 999px;
      padding: 2px 8px;
      min-width: 20px;
      text-align: center;
    }

    /* Recent posts */
    .bpl-recent-item {
      display: flex;
      gap: 12px;
      margin-bottom: 14px;
      text-decoration: none !important;
      align-items: flex-start;
    }
    .bpl-recent-item:last-child { margin-bottom: 0; }
    .bpl-recent-thumb {
      width: 64px;
      height: 64px;
      border-radius: 8px;
      object-fit: cover;
      flex-shrink: 0;
      border: 1px solid #e8dfd4;
    }
    .bpl-recent-title {
      font-family: 'Fraunces', serif;
      font-size: 12.5px;
      font-weight: 700;
      color: #1a1208;
      line-height: 1.42;
      margin-bottom: 5px;
      transition: color 0.15s;
    }
    .bpl-recent-item:hover .bpl-recent-title { color: #d4820a; }
    .bpl-recent-date { font-family: 'DM Mono', monospace; font-size: 10px; color: #72665a; }

    /* CTA sidebar */
    .bpl-cta-card {
      background: #1a1208;
      border-radius: 14px;
      padding: 22px;
    }
    .bpl-cta-tag {
      font-family: 'DM Mono', monospace;
      font-size: 9px;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: #d4820a;
      margin-bottom: 10px;
      display: block;
    }
    .bpl-cta-card h3 {
      font-family: 'Fraunces', serif;
      font-size: 1.05rem;
      font-weight: 700;
      color: #faf6ee;
      margin-bottom: 8px;
      line-height: 1.35;
    }
    .bpl-cta-card p { font-size: 12px; color: #b5a89a; line-height: 1.65; margin-bottom: 16px; }
    .bpl-cta-btn {
      display: block;
      background: #d4820a;
      color: #ffffff !important;
      font-weight: 700;
      font-size: 13px;
      padding: 11px 16px;
      border-radius: 8px;
      text-align: center;
      text-decoration: none !important;
      transition: background 0.15s;
    }
    .bpl-cta-btn:hover { background: #b86e08 !important; }

    /* ── Social share ── */
    .bpl-share {
      max-width: 820px;
      margin: 0 auto;
      padding: 32px 24px 48px;
      border-top: 1px solid #e8dfd4;
    }
    .bpl-share-label {
      font-family: 'DM Mono', monospace;
      font-size: 10px;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: #72665a;
      display: block;
      margin-bottom: 14px;
    }
    .bpl-share-row { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
    .bpl-share-btn {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 9px 18px;
      border-radius: 8px;
      font-size: 13px;
      font-weight: 600;
      font-family: 'Instrument Sans', system-ui, sans-serif;
      text-decoration: none !important;
      border: none;
      cursor: pointer;
      transition: transform 0.15s, box-shadow 0.15s, opacity 0.15s;
      color: #fff !important;
    }
    .bpl-share-btn:hover { transform: translateY(-2px); box-shadow: 0 4px 14px rgba(0,0,0,0.15); opacity: 0.92; }

    /* ── Related posts ── */
    .bpl-related {
      background: #ffffff;
      border-top: 1px solid #e8dfd4;
      padding: 52px 24px 68px;
    }
    .bpl-related-inner { max-width: 1180px; margin: 0 auto; }
    .bpl-related-eyebrow {
      font-family: 'DM Mono', monospace;
      font-size: 10px;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: #d4820a;
      margin-bottom: 6px;
      display: block;
    }
    .bpl-related-heading {
      font-family: 'Fraunces', serif;
      font-size: clamp(1.4rem, 3vw, 1.9rem);
      font-weight: 700;
      color: #1a1208;
      margin-bottom: 28px;
    }
    .bpl-related-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 20px;
    }
    .bpl-related-card {
      background: #faf6ee;
      border: 1px solid #e8dfd4;
      border-radius: 14px;
      overflow: hidden;
      text-decoration: none !important;
      display: flex;
      flex-direction: column;
      transition: transform 0.2s, box-shadow 0.2s;
    }
    .bpl-related-card:hover { transform: translateY(-3px); box-shadow: 0 8px 28px rgba(26,18,8,0.1); }
    .bpl-related-img { width: 100%; height: 160px; object-fit: cover; display: block; }
    .bpl-related-body { padding: 16px 18px 20px; flex: 1; display: flex; flex-direction: column; }
    .bpl-related-cat {
      font-family: 'DM Mono', monospace;
      font-size: 9px;
      font-weight: 600;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      background: rgba(212,130,10,0.1);
      color: #d4820a;
      border-radius: 999px;
      padding: 2px 9px;
      display: inline-block;
      margin-bottom: 9px;
    }
    .bpl-related-title {
      font-family: 'Fraunces', serif;
      font-size: 0.9rem;
      font-weight: 700;
      color: #1a1208;
      line-height: 1.42;
      flex: 1;
      margin-bottom: 10px;
      transition: color 0.15s;
    }
    .bpl-related-card:hover .bpl-related-title { color: #d4820a; }
    .bpl-related-meta { font-family: 'DM Mono', monospace; font-size: 10px; color: #72665a; }

    /* ── Read more arrow ── */
    .bpl-read-more {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-size: 12px;
      font-weight: 700;
      color: #d4820a;
      margin-top: auto;
    }

    /* ── Author box ── */
    .bpl-author {
      max-width: 820px;
      margin: 0 auto;
      padding: 32px 24px 40px;
      border-top: 1px solid #e8dfd4;
    }
    .bpl-author-inner {
      display: flex;
      gap: 20px;
      align-items: flex-start;
      background: #ffffff;
      border: 1px solid #e8dfd4;
      border-radius: 14px;
      padding: 24px;
    }
    .bpl-author-avatar {
      width: 64px;
      height: 64px;
      border-radius: 50%;
      background: #1a1208;
      color: #d4820a;
      font-family: 'Fraunces', serif;
      font-size: 1.4rem;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      letter-spacing: -1px;
    }
    .bpl-author-info { flex: 1; min-width: 0; }
    .bpl-author-label {
      font-family: 'DM Mono', monospace;
      font-size: 9px;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: #d4820a;
      display: block;
      margin-bottom: 4px;
    }
    .bpl-author-name {
      font-family: 'Fraunces', serif;
      font-size: 1.05rem;
      font-weight: 700;
      color: #1a1208;
      margin: 0 0 3px;
    }
    .bpl-author-role {
      font-family: 'DM Mono', monospace;
      font-size: 11px;
      color: #d4820a;
      margin: 0 0 10px;
      display: block;
    }
    .bpl-author-bio {
      font-size: 13px;
      color: #72665a;
      line-height: 1.7;
      margin: 0;
    }
    @media (max-width: 480px) {
      .bpl-author-inner { flex-direction: column; align-items: center; text-align: center; }
    }
  `;

  return (
    <div className="bpl-wrap">
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <div className="bpl-grid">
        {/* ── Main article content ── */}
        <main style={{ minWidth: 0 }}>
          <div dangerouslySetInnerHTML={{ __html: html }} />

          {/* Read count */}
          <div
            style={{
              maxWidth: 820,
              margin: "24px auto 0",
              padding: "0 24px",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <ViewCounter slug={post.slug} />
          </div>

          {/* Social share */}
          <div className="bpl-share">
            <span className="bpl-share-label">Share this article</span>
            <div className="bpl-share-row">
              <a
                href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bpl-share-btn"
                style={{ background: "#000000" }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.254 5.622 5.91-5.622Zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                Twitter / X
              </a>

              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bpl-share-btn"
                style={{ background: "#0077B5" }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn
              </a>

              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bpl-share-btn"
                style={{ background: "#1877F2" }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                Facebook
              </a>

              <a
                href={`https://wa.me/?text=${shareText}%20${shareUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bpl-share-btn"
                style={{ background: "#25D366" }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
                </svg>
                WhatsApp
              </a>

              <CopyLinkButton url={postUrl} />
            </div>
          </div>

          {/* Author box */}
          <div className="bpl-author">
            <div className="bpl-author-inner">
              <div className="bpl-author-avatar">MK</div>
              <div className="bpl-author-info">
                <span className="bpl-author-label">About the author</span>
                <h3 className="bpl-author-name">Mayank Kumar</h3>
                <span className="bpl-author-role">Founder &amp; Digital Marketing Expert, Mayank Digital Labs</span>
                <p className="bpl-author-bio">
                  Mayank is a web developer and digital marketing strategist with 5+ years of experience helping businesses across India, USA, and the UK grow through SEO, AI automation, and custom web development. He founded Mayank Digital Labs to bring enterprise-grade digital solutions to growing businesses.
                </p>
              </div>
            </div>
          </div>
        </main>

        {/* ── Right Sidebar ── */}
        <aside className="bpl-sidebar" style={{ minWidth: 0 }}>
          <div className="bpl-sidebar-sticky">

            {/* Categories */}
            <div className="bpl-sidebar-card">
              <span className="bpl-sidebar-title">Category</span>
              {categoryCounts.map(([cat, count]) => (
                <Link
                  key={cat}
                  href="/blog"
                  className={`bpl-cat-link${cat === post.category ? " bpl-cat-active" : ""}`}
                >
                  <span>{cat}</span>
                  <span className="bpl-cat-count">{count}</span>
                </Link>
              ))}
            </div>

            {/* Recent Posts */}
            {recentPosts.length > 0 && (
              <div className="bpl-sidebar-card">
                <span className="bpl-sidebar-title">Recent Posts</span>
                {recentPosts.map((p) => (
                  <Link key={p.slug} href={`/blog/${p.slug}`} className="bpl-recent-item">
                    <img
                      src={getCoverImage(p.slug, 400)}
                      alt={p.title}
                      width={64}
                      height={64}
                      className="bpl-recent-thumb"
                      loading="lazy"
                    />
                    <div>
                      <div className="bpl-recent-title">{p.title}</div>
                      <div className="bpl-recent-date">{formatDate(p.date)}</div>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {/* CTA box */}
            <div className="bpl-cta-card">
              <span className="bpl-cta-tag">Free Consultation</span>
              <h3>Want to grow your business faster?</h3>
              <p>
                Get a free 30-minute strategy call with our experts in SEO, AI automation, and digital marketing.
              </p>
              <a href="/contact#lead-form" className="bpl-cta-btn">
                Get Free Strategy Call →
              </a>
            </div>

          </div>
        </aside>
      </div>

      {/* ── Related Posts ── */}
      {relatedPosts.length > 0 && (
        <div className="bpl-related">
          <div className="bpl-related-inner">
            <span className="bpl-related-eyebrow">Keep reading</span>
            <h2 className="bpl-related-heading">Related Posts</h2>
            <div className="bpl-related-grid">
              {relatedPosts.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="bpl-related-card">
                  <img
                    src={getCoverImage(p.slug, 400)}
                    alt={p.title}
                    width={400}
                    height={200}
                    className="bpl-related-img"
                    loading="lazy"
                  />
                  <div className="bpl-related-body">
                    <span className="bpl-related-cat">{p.category}</span>
                    <h3 className="bpl-related-title">{p.title}</h3>
                    <span className="bpl-related-meta">
                      {formatDate(p.date)} · {p.readTime}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
