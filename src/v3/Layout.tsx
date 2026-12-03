import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { GithubIcon, LinkedinIcon, MailIcon, MenuIcon, CloseIcon, Asterisk, SOCIAL } from './shared';

const NAV = [
  { label: 'Work', hash: 'work' },
  { label: 'Sites', hash: 'websites' },
  { label: 'About', hash: 'about' },
  { label: 'Lab', hash: 'lab' },
  { label: 'Contact', hash: 'contact' },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname, location.hash]);

  return (
    <header className="v3-header">
      <nav aria-label="Main" className="v3-container v3-nav">
        <Link to="/" className="v3-brand" aria-label="Lovely Gucor, home" onClick={() => window.scrollTo({ top: 0 })}>
          <span className="v3-logo" aria-hidden="true">LG<Asterisk size={18} color="#FF7900" /></span>
          <span className="v3-brand-name">Lovely Gucor</span>
        </Link>
        <button
          type="button"
          className="v3-nav-toggle"
          aria-expanded={open}
          aria-controls="v3-nav-links"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
        <div id="v3-nav-links" className={`v3-nav-links${open ? ' open' : ''}`}>
          {NAV.map((n) => (
            <Link key={n.hash} to={`/#${n.hash}`} className="v3-nav-link">{n.label}</Link>
          ))}
          <a href={SOCIAL.resume} download className="v3-btn v3-btn-outline">RESUME ↓</a>
        </div>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="v3-footer">
      <div className="v3-container v3-footer-inner">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <p className="v3-footer-tag">Designed with intention. <span className="v3-serif">Built with caffeine.</span></p>
          <p className="v3-footer-meta">© {new Date().getFullYear()} LOVELY GUCOR · CEBU, PH</p>
        </div>
        <div className="v3-footer-links">
          <a href={SOCIAL.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GithubIcon size={18} /></a>
          <a href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedinIcon size={18} /></a>
          <a href={`mailto:${SOCIAL.email}`} aria-label="Email"><MailIcon size={18} /></a>
          <a href="#top" className="v3-footer-meta" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>BACK TO TOP ↑</a>
        </div>
      </div>
    </footer>
  );
}

/** Scrolls to the section named in the URL hash (works across route changes). */
export function useHashScroll() {
  const { hash, pathname } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const id = hash.slice(1);
    const go = (behavior: ScrollBehavior) => document.getElementById(id)?.scrollIntoView({ behavior, block: 'start' });
    const t = window.setTimeout(() => go('smooth'), 50);
    // On a fresh page load, images above the target shift it down; settle once everything has loaded.
    const onLoad = () => go('auto');
    if (document.readyState !== 'complete') window.addEventListener('load', onLoad, { once: true });
    return () => { window.clearTimeout(t); window.removeEventListener('load', onLoad); };
  }, [hash, pathname]);
}

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="v3">
      <a href="#main" className="v3-skip">Skip to content</a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </div>
  );
}
