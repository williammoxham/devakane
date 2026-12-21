import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Plate from '../components/Plate.jsx';
import Blocks, { slugify } from '../components/blocks/Blocks.jsx';
import Reactions from '../components/Reactions.jsx';
import NotFound from './NotFound.jsx';
import LocalNav from '../components/LocalNav.jsx';
import { posts, postBySlug, fmtDate } from '../data/posts/index.js';
import { site } from '../config/site.js';
import DOMPurify from 'dompurify';
import { fetchJournalPost } from '../lib/journal.js';

// Squarespace bodies come with their own block markup and lazy-loaded images. Keep the content,
// drop scripts and styling, and point images at a real source.
// Squarespace video blocks keep the player inside a data-html attribute, which the sanitizer
// drops. Swap each one for a simple placeholder holding just the video address first.
function findVideos(html) {
  const doc = new DOMParser().parseFromString(`<div>${html}</div>`, 'text/html');
  doc.querySelectorAll('[data-html]').forEach((el) => {
    const inner = new DOMParser().parseFromString(el.getAttribute('data-html'), 'text/html');
    const raw = inner.querySelector('iframe')?.getAttribute('src') || '';
    const holder = doc.createElement('div');
    if (raw) holder.setAttribute('data-video', raw.startsWith('//') ? `https:${raw}` : raw);
    el.replaceWith(holder);
  });
  return doc.body.firstChild.innerHTML;
}

function cleanBody(html, base = '') {
  const safe = DOMPurify.sanitize(findVideos(html), { FORBID_TAGS: ['style', 'script', 'noscript', 'form', 'input', 'button', 'iframe'], FORBID_ATTR: ['style'] });
  const doc = new DOMParser().parseFromString(`<div>${safe}</div>`, 'text/html');
  doc.querySelectorAll('img').forEach((img) => {
    const src = img.getAttribute('data-src') || img.getAttribute('data-image') || img.getAttribute('src');
    if (src) img.setAttribute('src', src.startsWith('//') ? `https:${src}` : src.includes('squarespace-cdn') && !src.includes('format=') ? `${src}?format=1500w` : src);
    img.setAttribute('loading', 'lazy');
    img.removeAttribute('width'); img.removeAttribute('height');
  });
  // Video placeholders (see findVideos) become embeds, YouTube and Vimeo only.
  doc.querySelectorAll('[data-video]').forEach((el) => {
    const src = el.getAttribute('data-video');
    let host = '';
    try { host = new URL(src).hostname; } catch { /* not a url */ }
    if (!/(^|\.)(youtube\.com|youtube-nocookie\.com|player\.vimeo\.com)$/.test(host)) { el.remove(); return; }
    const f = doc.createElement('iframe');
    f.setAttribute('src', src);
    f.setAttribute('allow', 'accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen');
    f.setAttribute('allowfullscreen', '');
    f.setAttribute('loading', 'lazy');
    f.setAttribute('title', 'Video');
    el.className = 'prose__video';
    el.removeAttribute('data-video');
    el.textContent = '';
    el.appendChild(f);
  });
  // Links back to the Squarespace blog become links on this site.
  const blogHost = (() => { try { return new URL(base).hostname; } catch { return ''; } })();
  doc.querySelectorAll('a[href]').forEach((a) => {
    try {
      const u = new URL(a.getAttribute('href'), base || window.location.href);
      if (blogHost && u.hostname === blogHost) {
        const m = u.pathname.match(/\/([^/]+)\/?$/);
        if (m) { a.setAttribute('href', `/journal/${m[1]}`); return; }
      }
    } catch { /* leave it */ }
    if (/^https?:/.test(a.getAttribute('href'))) { a.setAttribute('target', '_blank'); a.setAttribute('rel', 'noreferrer'); }
  });
  // Empty Squarespace spacer blocks would leave gaps.
  doc.querySelectorAll('.sqs-block-spacer, .spacer-block').forEach((el) => el.remove());
  return doc.body.firstChild.innerHTML;
}

function setHead(selector, tag, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) { el = document.createElement(tag); document.head.appendChild(el); }
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
}

function RemotePost({ slug }) {
  const [post, setPost] = useState(undefined);
  useEffect(() => {
    let live = true;
    fetchJournalPost(slug).then((p) => live && setPost(p)).catch(() => live && setPost(null));
    return () => { live = false; };
  }, [slug]);
  useEffect(() => {
    if (!post) return;
    document.title = `${post.title} | Deva Kane`;
    // Tell search engines this page, on Deva's domain, is the original.
    setHead('link[rel="canonical"]', 'link', { rel: 'canonical', href: `${window.location.origin}/journal/${post.slug}` });
    setHead('meta[name="description"]', 'meta', { name: 'description', content: post.dek || '' });
    setHead('meta[property="og:title"]', 'meta', { property: 'og:title', content: post.title });
    if (post.image) setHead('meta[property="og:image"]', 'meta', { property: 'og:image', content: post.image });
  }, [post]);

  if (post === undefined) return <div className="post post--loading container"><p className="meta">Loading the article</p></div>;
  if (!post) return <NotFound />;
  return <PostView post={post} />;
}

// How an article looks. Also used for the live preview on Deva's writing desk.
export function PostView({ post, preview = false }) {
  const progress = useReadingProgress();
  const body = useMemo(() => (post?.body ? cleanBody(post.body, post.url) : ''), [post]);
  return (
    <article className="post post--sq">
      {!preview && <LocalNav title={post.title} cta={{ label: 'All articles', to: '/journal' }} revealAfter={420} />}
      {!preview && <div className="post__progress" aria-hidden="true"><i style={{ transform: `scaleX(${progress})` }} /></div>}
      <header className={`post__head ${post.image ? '' : 'post__head--solo'}`}>
        <div className="post__head-text">
          {preview ? <span className="topic">{post.topic}</span> : <Link to={`/journal?topic=${encodeURIComponent(post.topic)}`} className="topic">{post.topic}</Link>}
          <h1>{post.title || 'Untitled'}</h1>
          {post.dek && <p className="post__dek">{post.dek}</p>}
          <p className="meta">By {post.author || site.agent.name}, {fmtDate(post.date)}. {post.minutes} min read.</p>
        </div>
        {post.image && <Plate className="post__cover" photo={post.image} alt="" />}
      </header>
      <div className="post__layout post__layout--single">
        <div className="prose prose--sq">
          <div dangerouslySetInnerHTML={{ __html: body }} />
          <aside className="author">
            <Plate className="author__img" scene="coast" tone={['#A8CFC6', '#0F2C3A']} photo={site.agent.portrait} alt={site.agent.name} sun={false} />
            <div>
              <strong>{site.agent.name}</strong>
              <p>{site.agent.title} with {site.agent.brokerage}. Questions about anything here? <Link to="/contact">Send a note.</Link></p>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}

function useReadingProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement;
      setP(h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight));
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return p;
}

function useActiveHeading(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '0px 0px -70% 0px' }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [ids.join()]);
  return active;
}

export default function Post() {
  const { slug } = useParams();
  if (!postBySlug[slug]) return <RemotePost slug={slug} />;
  return <GuidePost slug={slug} />;
}

function GuidePost({ slug }) {
  const post = postBySlug[slug];
  const progress = useReadingProgress();
  const headings = post ? post.blocks.filter((b) => b.type === 'h2').map((b) => ({ id: slugify(b.text), text: b.text })) : [];
  const active = useActiveHeading(headings.map((h) => h.id));
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (post) document.title = `${post.title} | Deva Kane`;
  }, [post]);

  if (!post) return <NotFound />;

  const i = posts.indexOf(post);
  const next = posts[(i + 1) % posts.length];

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: post.title, url });
      else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      /* share sheet dismissed */
    }
  };

  return (
    <article className="post">
      <LocalNav title={post.title} cta={{ label: copied ? 'Link copied' : 'Share', onClick: share }} revealAfter={420} />
      <div className="post__progress" aria-hidden="true"><i style={{ transform: `scaleX(${progress})` }} /></div>

      <header className="post__head">
        <div className="post__head-text">
          <Link to={`/journal?topic=${post.topic}`} className="topic">{post.topic}</Link>
          <h1>{post.title}</h1>
          <p className="post__dek">{post.dek}</p>
          <p className="meta">By {site.agent.name}, {fmtDate(post.date)}. {post.minutes} min read.</p>
        </div>
        <Plate className="post__cover" scene={post.cover.scene} tone={post.cover.tone} photo={post.cover.photo} alt="" />
      </header>

      <div className="post__layout">
        {headings.length > 1 && (
          <nav className="toc" aria-label="In this article">
            <p>In this article</p>
            <ul>
              {headings.map((h) => (
                <li key={h.id}><a href={`#${h.id}`} className={active === h.id ? 'is-on' : ''} onClick={(e) => { e.preventDefault(); document.getElementById(h.id)?.scrollIntoView({ behavior: 'smooth' }); }}>{h.text}</a></li>
              ))}
            </ul>
            <button className="textbtn" onClick={share}>{copied ? 'Link copied' : 'Share this article'}</button>
          </nav>
        )}
        <div className="prose">
          <Blocks blocks={post.blocks} />
          <Reactions slug={post.slug} />
          <aside className="author">
            <Plate className="author__img" scene="coast" tone={['#A8CFC6', '#0F2C3A']} photo={site.agent.portrait} alt={site.agent.name} sun={false} />
            <div>
              <strong>{site.agent.name}</strong>
              <p>{site.agent.title} with {site.agent.brokerage}. Questions about anything here? <Link to="/contact">Send a note.</Link></p>
            </div>
          </aside>
        </div>
      </div>

      {next && next !== post && (
        <Link to={`/journal/${next.slug}`} className="next">
          <span>Next article</span>
          <strong>{next.title}</strong>
        </Link>
      )}
    </article>
  );
}
