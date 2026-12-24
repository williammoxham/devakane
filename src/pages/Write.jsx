import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  deskLive, TOPICS, getSession, onAuthChange, signInWithPassword, signOut,
  listAll, getOne, savePost, deletePost, uploadImage, toPost, readMinutes,
} from '../lib/desk.js';
import { refreshJournal } from '../lib/journal.js';
import { fmtDate } from '../data/posts/index.js';
import { PostView } from './Post.jsx';
import { site } from '../config/site.js';
import { safeGet, safeSet } from '../lib/supabase.js';
import { ListingList, ListingEditor } from './WriteListings.jsx';
import '../styles/desk.css';

// Deva's private writing desk at /journal/write.
// Sign in with an emailed link, write in a fixed layout, publish straight to the Journal.
export default function Write() {
  const [session, setSession] = useState(undefined);

  useEffect(() => {
    document.title = 'Writing desk | Deva Kane';
    const robots = document.createElement('meta');
    robots.name = 'robots'; robots.content = 'noindex, nofollow';
    document.head.appendChild(robots);
    let off = () => {};
    getSession().then(setSession).catch(() => setSession(null));
    onAuthChange((s) => setSession(s)).then((u) => { off = u; });
    return () => { robots.remove(); off(); };
  }, []);

  return (
    <div className="desk page">
      {!deskLive && (
        <div className="desk__demo container">
          <strong>Demo mode.</strong> Supabase is not connected yet, so posts and photos save only in this browser. Once it is set up, this page signs Deva in and publishes for real.
        </div>
      )}
      {session === undefined ? <p className="container desk__wait">Opening the desk</p> : session ? <Desk session={session} /> : <SignIn />}
    </div>
  );
}

function SignIn() {
  const [email, setEmail] = useState(site.agent.email);
  const [other, setOther] = useState(false);
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const go = async (e) => {
    e.preventDefault();
    setBusy(true); setErr('');
    try {
      await signInWithPassword(email.trim(), password);
      // The desk opens on its own once Supabase reports the new session.
    } catch (x) {
      const m = x?.message || String(x || '');
      // Say what actually went wrong, and show Supabase's own words underneath.
      const why = /invalid login credentials/i.test(m)
        ? 'That email and password do not match.'
        : /email not confirmed/i.test(m)
          ? 'This account is not confirmed yet. Confirm it in Supabase > Authentication > Users.'
          : /api key|apikey/i.test(m)
            ? 'The site has the wrong Supabase key. Check VITE_SUPABASE_ANON_KEY in Vercel, then redeploy.'
            : /path|not found|404|failed to fetch|network/i.test(m)
              ? 'The site cannot reach Supabase. Check VITE_SUPABASE_URL in Vercel (it should end in .supabase.co), then redeploy.'
              : 'Could not sign in.';
      setErr(`${why} (Supabase said: ${m})`);
      setBusy(false);
    }
  };
  return (
    <section className="desk__signin container">
      <h1>Writing desk</h1>
      <p className="desk__lede">Write and publish posts for the Journal. You stay signed in on this device, so you only need this once.</p>
      <form onSubmit={go} className="desk__signform">
        {other ? (
          <>
            <label htmlFor="desk-email">Email</label>
            <input id="desk-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" />
          </>
        ) : (
          <input type="hidden" value={email} autoComplete="username" readOnly />
        )}
        <label htmlFor="desk-pass">Password</label>
        <input id="desk-pass" type="password" required autoFocus value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
        <button className="desk__btn desk__btn--go" disabled={busy || !password}>{busy ? 'Signing in' : 'Open the desk'}</button>
        {err && <p className="desk__err" role="alert">{err}</p>}
        <Link className="desk__link desk__other" to="/instructions">How to use your website</Link>
        {!other && <button type="button" className="desk__link desk__other" onClick={() => setOther(true)}>Signing in as someone other than {site.agent.name}?</button>}
      </form>
    </section>
  );
}

function Desk({ session }) {
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') === 'listings' ? 'listings' : 'posts';
  const editing = params.get('edit');
  const listing = params.get('listing');
  const go = (next) => setParams(next, { replace: false });

  if (editing) return <Editor id={editing === 'new' ? null : editing} onClose={() => go({})} onSaved={(id) => setParams({ edit: id }, { replace: true })} />;
  if (listing) return <ListingEditor id={listing === 'new' ? null : listing} onClose={() => go({ tab: 'listings' })} onSaved={(id) => setParams({ listing: id }, { replace: true })} />;

  // The top of the desk, shared by both tabs: title, Posts or Listings, and that tab's main button.
  const header = (action) => (
    <header className="desk__head">
      <div>
        <h1>Writing desk</h1>
        <div className="desk__tabs desk__tabs--main" role="tablist">
          <button role="tab" aria-selected={tab === 'posts'} className={tab === 'posts' ? 'is-on' : ''} onClick={() => go({})}>Posts</button>
          <button role="tab" aria-selected={tab === 'listings'} className={tab === 'listings' ? 'is-on' : ''} onClick={() => go({ tab: 'listings' })}>Listings</button>
        </div>
        <p className="desk__lede">
          {tab === 'posts'
            ? <>Everything you publish here appears on the <Link to="/journal">Journal</Link> right away.</>
            : <>Your homes for sale and recent sales. They appear in <Link to="/homes#featured">Featured properties</Link> as soon as you save.</>}
        </p>
      </div>
      <div className="desk__headact">
        {action}
        <Link className="desk__link" to="/instructions">How to use the desk</Link>
        {deskLive && <button className="desk__link" onClick={() => signOut()}>Sign out {session?.user?.email ? `(${session.user.email})` : ''}</button>}
      </div>
    </header>
  );

  return tab === 'listings'
    ? <ListingList header={header} onOpen={(id) => go({ listing: id })} />
    : <PostList header={header} onOpen={(id) => go(id ? { edit: id } : {})} />;
}

function PostList({ header, onOpen }) {
  const [rows, setRows] = useState(null);
  const [err, setErr] = useState('');
  useEffect(() => { listAll().then(setRows).catch(() => { setRows([]); setErr('Could not load your posts. Refresh to try again.'); }); }, []);
  return (
    <section className="desk__list container">
      {header(<button className="desk__btn desk__btn--go" onClick={() => onOpen('new')}>New post</button>)}
      {err && <p className="desk__err">{err}</p>}
      {rows === null ? <p className="desk__wait">Loading your posts</p> : rows.length === 0 ? (
        <div className="desk__empty">
          <h2>No posts yet</h2>
          <p>Start with a quick market update or a favorite local spot. You can save a draft and come back any time.</p>
          <button className="desk__btn desk__btn--go" onClick={() => onOpen('new')}>Write your first post</button>
        </div>
      ) : (
        <ul className="desk__rows">
          {rows.map((r) => (
            <li key={r.id}>
              <button className="desk__row" onClick={() => onOpen(r.id)}>
                <span className="desk__thumb">{r.cover_url ? <img src={r.cover_url} alt="" /> : null}</span>
                <span className="desk__rowtext">
                  <strong>{r.title || 'Untitled'}</strong>
                  <span>{r.topic} · {r.status === 'published' ? `Published ${fmtDate(String(r.published_at).slice(0, 10))}` : `Draft, edited ${fmtDate(String(r.updated_at).slice(0, 10))}`}</span>
                </span>
                <span className={`desk__pill ${r.status === 'published' ? 'is-live' : ''}`}>{r.status === 'published' ? 'Live' : 'Draft'}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

const BLANK = { title: '', dek: '', topic: TOPICS[0], cover_url: '', body: '', status: 'draft' };

function videoEmbed(url) {
  try {
    const u = new URL(url.trim());
    const yt = u.hostname.includes('youtu.be') ? u.pathname.slice(1) : u.hostname.includes('youtube') ? (u.searchParams.get('v') || u.pathname.split('/').filter(Boolean).pop()) : null;
    if (yt && /^[\w-]{6,}$/.test(yt)) return { src: `https://www.youtube-nocookie.com/embed/${yt}`, thumb: `https://i.ytimg.com/vi/${yt}/hqdefault.jpg` };
    const vm = u.hostname.includes('vimeo.com') ? u.pathname.split('/').filter(Boolean).pop() : null;
    if (vm && /^\d+$/.test(vm)) return { src: `https://player.vimeo.com/video/${vm}`, thumb: null };
  } catch { /* not a url */ }
  return null;
}

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function Editor({ id, onClose, onSaved }) {
  const [post, setPost] = useState(id ? null : { ...BLANK });
  const [tab, setTab] = useState('write');
  const [status, setStatus] = useState(''); // message in the bottom bar
  const [busy, setBusy] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [ask, setAsk] = useState(null); // 'link' | 'video' | 'delete'
  const [askVal, setAskVal] = useState('');
  const [uploading, setUploading] = useState(0);
  const [bodyHtml, setBodyHtml] = useState('');
  const body = useRef(null);
  const range = useRef(null);
  const photoInput = useRef(null);
  const coverInput = useRef(null);
  const draftKey = `desk:draft:${id || 'new'}`;

  // Load the post (or a backup of unsaved work).
  useEffect(() => {
    let live = true;
    const backup = safeGet(draftKey, null);
    const start = (p) => {
      if (!live) return;
      const use = backup && (!p || (backup.savedAt || '') > (p.updated_at || '')) ? { ...p, ...backup.post } : p;
      setPost(use);
      setBodyHtml(use.body || '');
      if (backup && use !== p) setStatus('Restored your unsaved changes.');
    };
    if (id) getOne(id).then((p) => start(p || { ...BLANK })).catch(() => setStatus('Could not open this post.'));
    else start({ ...BLANK });
    return () => { live = false; };
  }, [id]);

  // Put the saved body into the editable area once.
  useEffect(() => {
    if (post && body.current && body.current.dataset.ready !== String(post.id || 'new')) {
      body.current.innerHTML = post.body || '<p><br></p>';
      body.current.dataset.ready = String(post.id || 'new');
    }
  }, [post, tab]);

  // Keep a local backup while typing, so nothing is lost if the tab closes.
  useEffect(() => {
    if (!dirty || !post) return undefined;
    const t = setTimeout(() => safeSet(draftKey, { savedAt: new Date().toISOString(), post: { ...post, body: body.current?.innerHTML ?? post.body } }), 600);
    return () => clearTimeout(t);
  }, [post, dirty, bodyHtml]);

  useEffect(() => {
    const warn = (e) => { if (dirty) { e.preventDefault(); e.returnValue = ''; } };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  const set = (k) => (e) => { setPost((p) => ({ ...p, [k]: e.target.value })); setDirty(true); };
  const syncBody = () => { setBodyHtml(body.current?.innerHTML || ''); setDirty(true); };

  // ----- formatting -----
  const keepRange = () => {
    const sel = window.getSelection();
    if (sel.rangeCount && body.current?.contains(sel.anchorNode)) range.current = sel.getRangeAt(0).cloneRange();
  };
  const restoreRange = () => {
    body.current?.focus();
    if (range.current) { const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(range.current); }
  };
  const cmd = (name, value) => (e) => {
    e.preventDefault();
    body.current?.focus();
    if (name === 'formatBlock') {
      const cur = (document.queryCommandValue('formatBlock') || '').toLowerCase();
      document.execCommand('formatBlock', false, cur === value ? 'p' : value);
    } else document.execCommand(name, false, value);
    syncBody();
  };
  const insertHtml = (html) => { restoreRange(); document.execCommand('insertHTML', false, html); syncBody(); keepRange(); };

  const startAsk = (kind) => (e) => { e.preventDefault(); keepRange(); setAsk(kind); setAskVal(''); };
  const finishAsk = (e) => {
    e.preventDefault();
    const v = askVal.trim();
    if (ask === 'link' && v) {
      const href = /^(https?:|mailto:|tel:|\/)/.test(v) ? v : `https://${v}`;
      restoreRange();
      const sel = window.getSelection();
      if (sel.isCollapsed) document.execCommand('insertHTML', false, `<a href="${esc(href)}">${esc(v)}</a>`);
      else document.execCommand('createLink', false, href);
      syncBody();
    }
    if (ask === 'video') {
      const vid = videoEmbed(v);
      if (!vid) { setStatus('Paste a YouTube or Vimeo link.'); return; }
      insertHtml(`<div data-video="${vid.src}" contenteditable="false" class="desk__video">${vid.thumb ? `<img src="${vid.thumb}" alt="">` : ''}<span>Video</span></div><p><br></p>`);
    }
    setAsk(null);
  };

  const addPhotos = async (files) => {
    const list = [...files].filter((f) => f.type.startsWith('image/'));
    if (!list.length) return;
    setUploading((n) => n + list.length);
    for (const f of list) {
      try {
        const url = await uploadImage(f);
        insertHtml(`<figure><img src="${url}" alt=""><figcaption></figcaption></figure><p><br></p>`);
      } catch {
        setStatus('A photo did not upload. Try again, or try a smaller photo.');
      } finally {
        setUploading((n) => n - 1);
      }
    }
  };

  const setCover = async (file) => {
    if (!file) return;
    setUploading((n) => n + 1);
    try {
      const url = await uploadImage(file);
      setPost((p) => ({ ...p, cover_url: url })); setDirty(true);
    } catch { setStatus('The cover photo did not upload. Try again.'); }
    setUploading((n) => n - 1);
  };

  // Paste as clean paragraphs, so styling from Word, Docs or email never sneaks in.
  const onPaste = (e) => {
    const text = e.clipboardData.getData('text/plain');
    const files = [...(e.clipboardData.files || [])];
    e.preventDefault();
    if (files.length && !text) { keepRange(); addPhotos(files); return; }
    const parts = text.replace(/\r/g, '').split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
    const html = parts.length > 1 ? parts.map((p) => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`).join('') : esc(text).replace(/\n/g, '<br>');
    document.execCommand('insertHTML', false, html);
    syncBody();
  };

  const onDrop = (e) => {
    if (!e.dataTransfer?.files?.length) return;
    e.preventDefault();
    const pos = document.caretRangeFromPoint?.(e.clientX, e.clientY);
    if (pos) range.current = pos;
    addPhotos(e.dataTransfer.files);
  };

  // ----- saving -----
  const current = () => ({ ...post, body: body.current ? body.current.innerHTML : post.body });
  const save = async (publish) => {
    const p = current();
    if (publish && !p.title.trim()) { setStatus('Add a title before publishing.'); return; }
    if (uploading) { setStatus('Wait for the photos to finish uploading.'); return; }
    setBusy(true); setStatus('Saving');
    try {
      const saved = await savePost(p, { publish });
      safeSet(draftKey, null);
      try { localStorage.removeItem(draftKey); } catch { /* ignore */ }
      refreshJournal();
      setPost(saved); setDirty(false);
      if (body.current) body.current.dataset.ready = String(saved.id);
      setStatus(publish === true ? (post.status === 'published' ? 'Updated on the Journal.' : 'Published. It is live on the Journal now.') : publish === false ? 'Unpublished. It is a draft again.' : 'Draft saved.');
      if (!id) onSaved(saved.id);
    } catch (x) {
      setStatus(/row-level|permission|jwt|401|403/i.test(x.message || '') ? 'You are not allowed to publish from this account. Sign out and back in.' : 'Could not save. Check your connection and try again.');
    }
    setBusy(false);
  };
  const remove = async () => {
    setBusy(true);
    try { await deletePost(post.id); refreshJournal(); try { localStorage.removeItem(draftKey); } catch { /* ignore */ } onClose(); } catch { setStatus('Could not delete. Try again.'); setBusy(false); }
  };

  const previewPost = useMemo(() => (post && tab === 'preview' ? toPost({ ...post, body: bodyHtml, minutes: readMinutes(bodyHtml), published_at: post.published_at || new Date().toISOString() }) : null), [post, tab, bodyHtml]);

  if (!post) return <p className="container desk__wait">{status || 'Opening the post'}</p>;
  const live = post.status === 'published';

  return (
    <section className="desk__edit">
      <div className="desk__top container">
        <button className="desk__link" onClick={() => { if (!dirty || window.confirm('Leave without saving your changes?')) onClose(); }}>All posts</button>
        <div className="desk__tabs" role="tablist">
          <button role="tab" aria-selected={tab === 'write'} className={tab === 'write' ? 'is-on' : ''} onClick={() => setTab('write')}>Write</button>
          <button role="tab" aria-selected={tab === 'preview'} className={tab === 'preview' ? 'is-on' : ''} onClick={() => { setBodyHtml(body.current?.innerHTML || bodyHtml); setTab('preview'); }}>Preview</button>
        </div>
        <span className={`desk__pill ${live ? 'is-live' : ''}`}>{live ? 'Live' : 'Draft'}</span>
      </div>

      {tab === 'preview' && previewPost ? (
        <div className="desk__preview"><PostView post={previewPost} preview /></div>
      ) : null}

      <div className="desk__form container" hidden={tab !== 'write'}>
        <label className="desk__cover">
          {post.cover_url ? <img src={post.cover_url} alt="" /> : <span>Add a cover photo<small>Wide photos look best. It shows at the top of the post and on the Journal.</small></span>}
          <input ref={coverInput} type="file" accept="image/*" onChange={(e) => setCover(e.target.files[0])} />
        </label>
        {post.cover_url && (
          <div className="desk__coveract">
            <button className="desk__link" onClick={() => coverInput.current?.click()}>Change cover</button>
            <button className="desk__link" onClick={() => { setPost((p) => ({ ...p, cover_url: '' })); setDirty(true); }}>Remove cover</button>
          </div>
        )}

        <div className="desk__meta">
          <label className="desk__topic">
            <span>Topic</span>
            <select value={post.topic} onChange={set('topic')}>
              {[...new Set([...TOPICS, post.topic])].map((t) => <option key={t}>{t}</option>)}
            </select>
          </label>
        </div>

        <textarea className="desk__title" rows={1} placeholder="Title" value={post.title} onChange={(e) => { set('title')(e); e.target.style.height = 'auto'; e.target.style.height = `${e.target.scrollHeight}px`; }} />
        <textarea className="desk__dek" rows={2} placeholder="One or two sentences that sum it up. This shows under the title and on the Journal." value={post.dek} onChange={set('dek')} maxLength={280} />

        <div className="desk__toolbar" role="toolbar" aria-label="Formatting">
          <button onMouseDown={cmd('formatBlock', 'h2')} title="Heading">Heading</button>
          <button onMouseDown={cmd('formatBlock', 'h3')} title="Small heading">Subhead</button>
          <span className="desk__sep" />
          <button onMouseDown={cmd('bold')} title="Bold"><b>B</b></button>
          <button onMouseDown={cmd('italic')} title="Italic"><i>I</i></button>
          <button onMouseDown={startAsk('link')} title="Link">Link</button>
          <span className="desk__sep" />
          <button onMouseDown={cmd('insertUnorderedList')} title="Bulleted list">• List</button>
          <button onMouseDown={cmd('insertOrderedList')} title="Numbered list">1. List</button>
          <button onMouseDown={cmd('formatBlock', 'blockquote')} title="Quote">Quote</button>
          <span className="desk__sep" />
          <button onMouseDown={(e) => { e.preventDefault(); keepRange(); photoInput.current?.click(); }} title="Photo">Photo</button>
          <button onMouseDown={startAsk('video')} title="YouTube or Vimeo video">Video</button>
          <button onMouseDown={cmd('removeFormat')} title="Clear formatting">Clear</button>
          <input ref={photoInput} type="file" accept="image/*" multiple hidden onChange={(e) => { addPhotos(e.target.files); e.target.value = ''; }} />
        </div>

        {ask && ask !== 'delete' && (
          <form className="desk__ask" onSubmit={finishAsk}>
            <input autoFocus value={askVal} onChange={(e) => setAskVal(e.target.value)} placeholder={ask === 'link' ? 'Paste a link, e.g. https://www.santacruzca.gov' : 'Paste a YouTube or Vimeo link'} />
            <button className="desk__btn">{ask === 'link' ? 'Add link' : 'Add video'}</button>
            <button type="button" className="desk__link" onClick={() => setAsk(null)}>Cancel</button>
          </form>
        )}
        {uploading > 0 && <p className="desk__uploading">Uploading {uploading} photo{uploading > 1 ? 's' : ''}</p>}

        <div
          ref={body}
          className="desk__body prose prose--sq"
          contentEditable
          suppressContentEditableWarning
          role="textbox"
          aria-multiline="true"
          aria-label="Post body"
          data-placeholder="Start writing. Use Heading to break it into sections, and Photo to add pictures anywhere."
          onInput={syncBody}
          onKeyUp={keepRange}
          onMouseUp={keepRange}
          onBlur={keepRange}
          onPaste={onPaste}
          onDrop={onDrop}
          onDragOver={(e) => e.preventDefault()}
        />
      </div>

      <div className="desk__bar">
        <div className="container desk__barin">
          <p className="desk__status" role="status">{status || (dirty ? 'Unsaved changes' : live ? 'Live on the Journal' : 'Draft')}</p>
          <div className="desk__actions">
            {post.id && ask !== 'delete' && <button className="desk__link desk__link--danger" onClick={() => setAsk('delete')} disabled={busy}>Delete</button>}
            {ask === 'delete' && (
              <span className="desk__confirm">Delete for good? <button className="desk__btn desk__btn--danger" onClick={remove} disabled={busy}>Delete</button> <button className="desk__link" onClick={() => setAsk(null)}>Keep</button></span>
            )}
            {live && <Link className="desk__link" to={`/journal/${post.slug}`} target="_blank">View</Link>}
            {live && <button className="desk__btn" onClick={() => save(false)} disabled={busy}>Unpublish</button>}
            {!live && <button className="desk__btn" onClick={() => save(undefined)} disabled={busy}>Save draft</button>}
            <button className="desk__btn desk__btn--go" onClick={() => save(true)} disabled={busy}>{live ? 'Update' : 'Publish'}</button>
          </div>
        </div>
      </div>
    </section>
  );
}
