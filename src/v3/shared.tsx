import React, { useCallback, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';

/** Renders text with \n\n paragraphs, **bold** and *italic*. */
export function RichText({ text, className = 'v3-body' }: { text: string; className?: string }) {
  const paragraphs = text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  return (
    <>
      {paragraphs.map((p, i) => (
        <p key={i} className={className} style={{ whiteSpace: 'pre-line' }}>
          {renderInline(p)}
        </p>
      ))}
    </>
  );
}

export function renderInline(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const [, label, href] = link;
      return href.startsWith('/')
        ? <Link key={i} to={href} className="v3-inline-link">{label}</Link>
        : <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="v3-inline-link">{label}</a>;
    }
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) return <em key={i}>{part.slice(1, -1)}</em>;
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

export const isRealLink = (url?: string) => !!url && url.trim() !== '' && url !== '#' && !/^javascript:/i.test(url);

type IconProps = { size?: number };
const svg = (size: number, children: React.ReactNode, fill = 'none') => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={fill === 'none' ? 'currentColor' : 'none'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);
export const ArrowRight = ({ size = 18 }: IconProps) => svg(size, <path d="M5 12h14M12 5l7 7-7 7" />);
export const ArrowLeft = ({ size = 18 }: IconProps) => svg(size, <path d="M19 12H5M12 19l-7-7 7-7" />);
export const ArrowDownRight = ({ size = 18 }: IconProps) => svg(size, <path d="M7 7l10 10M17 8v9H8" />);
export const ArrowUpRight = ({ size = 18 }: IconProps) => svg(size, <path d="M7 17L17 7M8 7h9v9" />);
export const CloseIcon = ({ size = 20 }: IconProps) => svg(size, <path d="M6 18L18 6M6 6l12 12" />);
export const MenuIcon = ({ size = 22 }: IconProps) => svg(size, <path d="M4 6h16M4 12h16M4 18h16" />);
export const CheckIcon = ({ size = 20 }: IconProps) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#FF7900" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
);
export const GithubIcon = ({ size = 20 }: IconProps) => svg(size, <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />, 'currentColor');
export const LinkedinIcon = ({ size = 20 }: IconProps) => svg(size, <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />, 'currentColor');
export const MailIcon = ({ size = 20 }: IconProps) => svg(size, <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>);

export const SOCIAL = {
  github: 'https://github.com/Lablydaby',
  linkedin: 'https://www.linkedin.com/in/lovely-shane-gucor-94a1071b5/',
  email: 'gucorlovely@gmail.com',
  resume: '/Resume_Gucor.pdf',
};

/** Locks body scroll and wires Escape while an overlay is open. */
export function useOverlay(open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); };
  }, [open, onClose]);
}

/** Full-screen image viewer with prev/next and keyboard support. */
export function Lightbox({ images, index, onChange, onClose, title }: {
  images: string[]; index: number; onChange: (i: number) => void; onClose: () => void; title: string;
}) {
  const prev = useCallback(() => onChange((index - 1 + images.length) % images.length), [index, images.length, onChange]);
  const next = useCallback(() => onChange((index + 1) % images.length), [index, images.length, onChange]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'Escape') { e.stopPropagation(); onClose(); }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [prev, next, onClose]);

  // Portal to <body>: a parent with backdrop-filter (the project modal) would otherwise trap position: fixed.
  return createPortal(
    <div className="v3 v3-lightbox" style={{ minHeight: 0 }} role="dialog" aria-modal="true" aria-label={`${title} image ${index + 1} of ${images.length}`} onClick={(e) => { e.stopPropagation(); onClose(); }}>
      <img src={images[index]} alt={`${title} — ${index + 1} of ${images.length}`} onClick={(e) => e.stopPropagation()} />
      <button type="button" className="v3-lightbox-btn v3-lightbox-close" aria-label="Close image" onClick={(e) => { e.stopPropagation(); onClose(); }} autoFocus><CloseIcon /></button>
      {images.length > 1 && (
        <>
          <button type="button" className="v3-lightbox-btn v3-lightbox-prev" aria-label="Previous image" onClick={(e) => { e.stopPropagation(); prev(); }}><ArrowLeft size={20} /></button>
          <button type="button" className="v3-lightbox-btn v3-lightbox-next" aria-label="Next image" onClick={(e) => { e.stopPropagation(); next(); }}><ArrowRight size={20} /></button>
          <span className="v3-lightbox-count">{index + 1} / {images.length}</span>
        </>
      )}
    </div>,
    document.body,
  );
}

/** The LG✳ signature: a flat eight-arm asterisk with equal, rounded arms. Decorative. */
export function Asterisk({ size = 18, color = 'currentColor', weight = 30, className }: { size?: number | string; color?: string; weight?: number; className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" width={size} height={size} viewBox="-100 -100 200 200" className={className}>
      <g fill={color}>
        {[0, 45, 90, 135].map((r) => (
          <rect key={r} x={-weight / 2} y={-100} width={weight} height={200} rx={weight / 2} transform={`rotate(${r})`} />
        ))}
      </g>
    </svg>
  );
}
