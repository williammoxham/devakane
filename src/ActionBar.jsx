import { useLocation } from 'react-router-dom';
import { site } from '../config/site.js';
import { openContact } from './ContactModal.jsx';

// Phones only: one tap to call, text, or write to Deva.
export default function ActionBar() {
  const a = site.agent;
  // Not on Deva's writing desk, where the publish bar sits at the bottom.
  if (useLocation().pathname.startsWith('/journal/write')) return null;
  const sms = a.phoneHref.replace('tel:', 'sms:');
  return (
    <nav className="abar" aria-label="Contact Deva">
      <a href={a.phoneHref}>Call</a>
      <a href={sms}>Text</a>
      <button type="button" onClick={() => openContact()}>Message</button>
    </nav>
  );
}
