'use client';

import { useEffect, useState } from 'react';
import { WhatsAppIcon } from './Icons';
import { site } from './data';

/**
 * A WhatsApp bubble that appears once the visitor scrolls past the hero,
 * and steps aside when the contact section is on screen.
 */
export function FloatingChat() {
  const [show, setShow] = useState(false);
  const [atContact, setAtContact] = useState(false);
  const [note, setNote] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const contact = document.getElementById('contact');
    const io = contact
      ? new IntersectionObserver(([e]) => setAtContact(e.isIntersecting), { threshold: 0.15 })
      : null;
    if (contact && io) io.observe(contact);
    return () => {
      window.removeEventListener('scroll', onScroll);
      io?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!show || sessionStorage.getItem('cs-chat-note')) return;
    const open = window.setTimeout(() => setNote(true), 1400);
    // Tuck the note away on its own so it never sits on top of the content for long.
    const close = window.setTimeout(() => {
      setNote(false);
      sessionStorage.setItem('cs-chat-note', '1');
    }, 10_000);
    return () => {
      window.clearTimeout(open);
      window.clearTimeout(close);
    };
  }, [show]);

  const visible = show && !atContact;
  const closeNote = () => {
    setNote(false);
    sessionStorage.setItem('cs-chat-note', '1');
  };

  return (
    <div className="fchat" data-on={visible}>
      {note && visible && (
        <div className="fchat-note" role="status">
          <button type="button" className="fchat-x" onClick={closeNote} aria-label="Dismiss">
            ×
          </button>
          <p>
            <b>Got a project in mind?</b> Message me on WhatsApp and tell me about it.
          </p>
        </div>
      )}
      <a
        className="fchat-btn"
        href={site.whatsappHref}
        target="_blank"
        rel="noreferrer"
        onClick={closeNote}
        aria-label="Chat with Codesavan on WhatsApp"
        tabIndex={visible ? 0 : -1}
      >
        <WhatsAppIcon size={26} />
      </a>
    </div>
  );
}
