'use client';

import { useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '#lineup', label: 'Lineup' },
  { href: '#battle', label: 'Battle' },
  { href: '#zones', label: 'Zones' },
  { href: '#partners', label: 'Partners' },
  { href: '#faq', label: 'FAQ' }
];

const MENU_LINKS = [
  { href: '#lineup', label: 'Lineup' },
  { href: '#battle', label: 'Battle' },
  { href: '#zones', label: 'Zones' },
  { href: '#partners', label: 'Partners' },
  { href: '#tickets', label: 'Tickets' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' }
];

/** navigation: top bar that hides on scroll down, plus the phone menu overlay */
export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState<boolean | null>(null);
  const hiddenRef = useRef(false);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const focusAfter = useRef<'close' | 'open' | null>(null);

  // The original adds and removes is-hidden with classList: after the first hide, an empty class="" stays.
  const show = () => { if (hiddenRef.current) setHidden(false); hiddenRef.current = false; };

  useEffect(() => {
    let lastY = window.scrollY, run = 0;
    const onScroll = () => {
      const y = window.scrollY, delta = y - lastY;
      lastY = y;
      if (!delta) return;
      if (Math.sign(delta) !== Math.sign(run)) run = 0;
      run += delta;
      let next = hiddenRef.current;
      if (y < 80) next = false;
      else if (run > 30) next = true;
      else if (run < -60) next = false;
      if (next !== hiddenRef.current) { hiddenRef.current = next; setHidden(next); }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (focusAfter.current === 'close') closeButton.current?.focus();
    else if (focusAfter.current === 'open') openButton.current?.focus();
    focusAfter.current = null;
    if (open) window.motionKit?.wheel?.stop();
    else window.motionKit?.wheel?.start();
  }, [open]);

  const openMenu = () => { show(); focusAfter.current = 'close'; setOpen(true); };
  const closeMenu = () => { focusAfter.current = 'open'; setOpen(false); };

  return (
    <header id="navigation" data-8b-section="navigation" className={hidden ? 'is-hidden' : hidden === false ? '' : undefined} onFocus={show}>
      <a className="nav__logo" href="#opening" aria-label="ONDO 온도, back to the top">
        <span>ONDO</span>
        <span lang="ko">온도</span>
      </a>
      {" "}
      <nav aria-label="Main">
        <ul className="nav__links">
          {LINKS.map(link => (
            <li key={link.href}>
              <a className="m-link" href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      {" "}
      <a className="m-btn nav__cta" href="#tickets">
        <span className="m-btn__label">Tickets</span>
      </a>
      {" "}
      <button ref={openButton} className="m-iconbtn nav__menu" type="button" aria-expanded={open} aria-controls="menu" aria-label="Open menu" onClick={openMenu}>
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path d="M4 8h16M4 16h16" />
        </svg>
      </button>
      {" "}
      <div className="menu" id="menu" hidden={!open} onKeyDown={event => { if (event.key === 'Escape') closeMenu(); }}>
        <button ref={closeButton} className="m-iconbtn menu__close" type="button" aria-label="Close menu" onClick={closeMenu}>
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
        {" "}
        <ul>
          {MENU_LINKS.map(link => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setOpen(false)}>{link.label}</a>
            </li>
          ))}
        </ul>
        <p className="menu__meta m-text-4">12–13 June 2027 · Pier Arena, Rotterdam</p>
      </div>
    </header>
  );
}
