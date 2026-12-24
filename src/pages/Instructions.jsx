import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/desk.css';

// Deva's how-to for his website and writing desk, at /instructions.
// Kept out of search results; linked from the writing desk.
export default function Instructions() {
  useEffect(() => {
    document.title = 'How to use your website | Deva Kane';
    const robots = document.createElement('meta');
    robots.name = 'robots'; robots.content = 'noindex, nofollow';
    document.head.appendChild(robots);
    return () => robots.remove();
  }, []);

  return (
    <article className="page guide">
      <div className="container guide__wrap">
        <header className="guide__head">
          <h1>Your website: a quick guide</h1>
          <p className="guide__lede">
            Deva, you run your site yourself from one private page, your writing desk. Post to your Journal and add your
            listings there, and they go live right away.
          </p>
          <Link className="desk__btn desk__btn--go guide__cta" to="/journal/write">Open the writing desk</Link>
        </header>

        <nav className="guide__toc" aria-label="On this page">
          <a href="#getting-in">Getting in</a>
          <a href="#your-site">What's on your site</a>
          <a href="#posts">Writing a post</a>
          <a href="#listings">Adding a listing</a>
          <a href="#tips">Tips</a>
        </nav>

        <section id="getting-in">
          <h2>Getting in</h2>
          <ol>
            <li>Go to <Link to="/journal/write"><b>{window.location.host}/journal/write</b></Link>.</li>
            <li>Type your password and tap <b>Open the desk</b>.</li>
            <li>Bookmark the page, or add it to your phone's home screen.</li>
          </ol>
          <p>You stay signed in on that phone or computer, so you only do this once per device. Only your account can sign in and publish. Ask Will for your password.</p>
        </section>

        <section id="your-site">
          <h2>What's on your site</h2>
          <p>
            The centerpiece is <b>your own interactive map of Santa Cruz County</b>. It was designed and built from scratch
            for this site, so no other agent has it. It is a 3D survey drawing of the whole county, from the redwood ridges
            down to the bay, shaped from real elevation data. Visitors turn it, tilt it and zoom in with a finger or a
            trackpad, and tap a neighborhood for a short card about life there.
          </p>
          <div className="guide__table">
            <table>
              <thead><tr><th>Part of the site</th><th>What visitors get</th></tr></thead>
              <tbody>
                <tr><td>Home page header</td><td>A Santa Cruz sunset photo with a search box. Searching opens every home for sale in the county, right on your site.</td></tr>
                <tr><td>Homes for sale search</td><td>Live Coldwell Banker listings in a window on your site. A <b>Talk to Deva about a home</b> button emails you which home they mean.</td></tr>
                <tr><td>Meet Deva</td><td>Your photo, your story, Coldwell Banker and Woodhouse, with your phone, email and license.</td></tr>
                <tr><td>Featured properties</td><td>Your own listings from the writing desk: homes for sale first, then recent sales. Each home has its own page with photos.</td></tr>
                <tr><td>Neighborhoods</td><td>A guide to the county's neighborhoods, from the Westside to Watsonville.</td></tr>
                <tr><td>Home value</td><td>A <b>What's my home worth?</b> request that comes straight to you.</td></tr>
                <tr><td>Journal</td><td>Your posts, plus the Woodhouse story, a day in Santa Cruz, coffee and beer guides, trails and local shops.</td></tr>
                <tr><td>Surf Watch</td><td>Live swell, water temperature, tide and wind, plus every surf break in the county, sorted by skill level.</td></tr>
                <tr><td>Tools</td><td>Monthly payment and rent-versus-buy calculators.</td></tr>
                <tr><td>Contact</td><td>Contact forms throughout, and a Call, Text and Message bar on phones.</td></tr>
              </tbody>
            </table>
          </div>
          <p>Messages people send from the site come to <b>deva.kane@cbrealty.com</b>, so you can reply directly.</p>
        </section>

        <section id="posts">
          <h2>Writing a Journal post</h2>
          <p>A post takes about 10 minutes and goes live the moment you tap <b>Publish</b>.</p>
          <ol>
            <li>Open your writing desk and stay on the <b>Posts</b> tab.</li>
            <li>Tap <b>New post</b>.</li>
            <li>Tap the striped box at the top to add a <b>cover photo</b>. Wide photos look best.</li>
            <li>Pick a <b>Topic</b>, such as Market update, Buying, Selling or Santa Cruz life.</li>
            <li>Type a <b>Title</b>, then a one or two sentence <b>summary</b> under it.</li>
            <li>
              Write the post in the big area below. The black toolbar adds:
              <ul>
                <li><b>Heading</b> and <b>Subhead</b> to break it into sections</li>
                <li><b>B</b>, <b>I</b> and <b>Link</b> for bold, italic and links</li>
                <li><b>List</b>, numbered lists and <b>Quote</b></li>
                <li><b>Photo</b> to add pictures anywhere, each with an optional caption</li>
                <li><b>Video</b> for a YouTube or Vimeo link</li>
              </ul>
            </li>
            <li>Tap <b>Preview</b> to see exactly how it will look.</li>
            <li>Tap <b>Publish</b>. It is live on your Journal right away.</li>
          </ol>
          <p>Not ready yet? Tap <b>Save draft</b> and come back any time. Drafts never show on the site.</p>
          <p><b>To fix or remove a post later:</b> open it from the Posts list. Tap <b>Update</b> to save changes, <b>Unpublish</b> to take it down but keep it as a draft, or <b>Delete</b> to remove it for good.</p>
        </section>

        <section id="listings">
          <h2>Adding a listing</h2>
          <p>Your listings show in <b>Featured properties</b> on the home page and on the Properties page, each with its own page of photos. Sold homes show too, so visitors see your track record.</p>
          <ol>
            <li>Open your writing desk and tap the <b>Listings</b> tab.</li>
            <li>Tap <b>New listing</b>.</li>
            <li>Tap <b>Add photos</b> and pick as many as you like. The first one is the cover. Use the arrows on each photo to reorder, or the ✕ to remove one.</li>
            <li>Pick the status: <b>Coming soon</b>, <b>Active</b>, <b>Pending</b> or <b>Sold</b>.</li>
            <li>Fill in the street address, town, price, beds, baths and square feet. Lot size is optional.</li>
            <li>Write a short description. Leave a blank line between paragraphs.</li>
            <li>Optional: paste the link to the full Coldwell Banker listing.</li>
            <li>Tap <b>Save listing</b>. It is live right away.</li>
          </ol>
          <p><b>When a home sells:</b> open it from the Listings list, tap <b>Sold</b>, change the price to the sold price, and tap <b>Save changes</b>. It moves to Recently sold with a black Sold badge.</p>
          <p><b>To hide a listing</b> without deleting it, untick <b>Show on the website</b> and save. Tap <b>Delete</b> to remove it for good.</p>
        </section>

        <section id="tips">
          <h2>Tips</h2>
          <ul>
            <li><b>Post from your phone.</b> Photos from your camera roll upload fine. The site shrinks them automatically, so they upload fast.</li>
            <li><b>Nothing is lost if a tab closes.</b> A post you are writing is saved on that device and comes back when you reopen the desk.</li>
            <li><b>Paste freely.</b> Text pasted from email, Word or Google Docs comes in as clean paragraphs in your site's fonts.</li>
            <li><b>Change a post's photos or text any time.</b> Open it, edit, and tap <b>Update</b>.</li>
            <li><b>New phone or computer?</b> Go to the writing desk and type your password once.</li>
            <li><b>Forgot your password?</b> Will can set a new one for you.</li>
            <li><b>Something looks wrong?</b> Take a screenshot and send it to Will.</li>
          </ul>
        </section>

        <p className="guide__end"><Link className="desk__btn desk__btn--go" to="/journal/write">Open the writing desk</Link></p>
      </div>
    </article>
  );
}
