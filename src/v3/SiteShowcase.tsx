import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Site } from '../data/sites';
import { ArrowRight, ArrowUpRight } from './shared';

/**
 * Makes a tall capture inside a fixed-size viewport scroll itself like a screen recording.
 * Plays only while on screen; the CSS pauses it on hover/focus and turns it off for reduced motion.
 */
function useAutoScroll() {
  const viewport = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const [distance, setDistance] = useState(0);
  const [visible, setVisible] = useState(false);

  const measure = () => {
    if (viewport.current && img.current) {
      setDistance(Math.max(0, img.current.offsetHeight - viewport.current.clientHeight));
    }
  };

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (viewport.current) ro.observe(viewport.current);
    if (img.current) ro.observe(img.current);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = viewport.current;
    if (!el || typeof IntersectionObserver === 'undefined') { setVisible(true); return; }
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return { viewport, img, distance, playing: visible && distance > 0, onLoad: measure };
}

export function ScrollingBrowser({ site, large }: { site: Site; large?: boolean }) {
  const { viewport, img, distance, playing, onLoad } = useAutoScroll();
  const style = { '--scroll-distance': `${-distance}px`, '--scroll-duration': `${site.duration}s` } as React.CSSProperties;
  return (
    <div className={`v3-browser${large ? ' large' : ''}`}>
      <div className="v3-browser-bar" aria-hidden="true">
        <span className="v3-browser-dots"><i /><i /><i /></span>
        <span className="v3-browser-url">{site.displayUrl}</span>
      </div>
      <div
        ref={viewport}
        className={`v3-browser-viewport${playing ? ' playing' : ''}`}
        style={style}
        tabIndex={0}
        role="region"
        aria-label={`Desktop preview of ${site.name}, scrolling automatically. Hover or focus to pause.`}
      >
        <img ref={img} src={site.image} alt={`Full desktop page of the ${site.name} website`} loading="lazy" onLoad={onLoad} />
      </div>
    </div>
  );
}

export function ScrollingPhone({ site }: { site: Site }) {
  const { viewport, img, distance, playing, onLoad } = useAutoScroll();
  // Phones scroll a little faster than the desktop so both finish around the same time.
  const style = { '--scroll-distance': `${-distance}px`, '--scroll-duration': `${Math.round(site.duration * 0.8)}s` } as React.CSSProperties;
  return (
    <div className="v3-phone">
      <div
        ref={viewport}
        className={`v3-phone-screen${playing ? ' playing' : ''}`}
        style={style}
        tabIndex={0}
        role="region"
        aria-label={`Mobile preview of ${site.name}, scrolling automatically. Hover or focus to pause.`}
      >
        <img ref={img} src={site.mobileImage} alt={`Mobile page of the ${site.name} website`} loading="lazy" onLoad={onLoad} />
      </div>
      <span className="v3-phone-island" aria-hidden="true" />
    </div>
  );
}

export function SiteCard({ site, index, featured }: { site: Site; index: number; featured?: boolean }) {
  return (
    <article className={`v3-site${featured ? ' featured' : ''}`}>
      <div className="v3-devices">
        <ScrollingBrowser site={site} large={featured} />
        <ScrollingPhone site={site} />
      </div>
      <div className="v3-site-body">
        <p className="v3-card-meta">{String(index + 1).padStart(2, '0')} · {site.kind}</p>
        <h3>{site.name}</h3>
        <p className="v3-card-text">{site.description}</p>
        <div className="v3-chips">
          <span className={`v3-chip${site.role === 'Design & development' ? ' v3-chip-accent' : ''}`}>{site.role}</span>
          <span className="v3-chip v3-chip-soft">Desktop + mobile</span>
        </div>
        <div className="v3-actions" style={{ gap: 18 }}>
          <a href={site.url} target="_blank" rel="noopener noreferrer" className="v3-card-cta">Visit site <ArrowUpRight /></a>
          {site.caseStudy && <Link to={site.caseStudy} className="v3-card-cta" style={{ color: '#D6D3D1' }}>Case study <ArrowRight /></Link>}
        </div>
      </div>
    </article>
  );
}
