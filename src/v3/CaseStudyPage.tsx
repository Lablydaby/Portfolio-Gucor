import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { caseStudiesData, getCaseStudyBySlug } from '../data/caseStudies';
import type { CaseStudyItem } from '../data/caseStudies';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckIcon, Lightbox, RichText, isRealLink, renderInline } from './shared';

const pad = (n: number) => String(n).padStart(2, '0');
const stripNumber = (t: string) => t.replace(/^\d+\s*[—-]\s*/, '');

type Section = { id: string; label: string; node: React.ReactNode };

function MetaRow({ study }: { study: CaseStudyItem }) {
  const items = [
    { k: 'Client', v: study.client },
    { k: 'Year', v: study.year },
    { k: 'Role', v: study.role?.replace(/\s*•\s*/g, ', ') },
    { k: study.tools ? 'Tools' : study.discipline ? 'Discipline' : '', v: study.tools?.join(' · ') ?? study.discipline },
  ].filter((i) => i.k && i.v);
  return (
    <dl className="v3-meta">
      {items.map((i) => (
        <div key={i.k}><dt className="v3-label">{i.k}</dt><dd>{i.v}</dd></div>
      ))}
    </dl>
  );
}

function Bars({ study }: { study: CaseStudyItem }) {
  const row = study.resultsTable?.find((r) => /conversion rate/i.test(r.metric));
  if (!row) return null;
  const a = parseFloat(row.before), b = parseFloat(row.after);
  if (!isFinite(a) || !isFinite(b)) return null;
  const max = Math.max(a, b);
  const [la, lb] = study.versionLabels ?? ['Before', 'After'];
  const data = [
    { label: la, value: row.before, pct: (a / max) * 100, win: b <= a },
    { label: lb, value: row.after, pct: (b / max) * 100, win: b > a },
  ];
  return (
    <div className="v3-bars" role="img" aria-label={`Conversion rate: ${la} ${row.before}, ${lb} ${row.after}`}>
      <p className="v3-label">Conversion rate</p>
      {data.map((d) => (
        <div key={d.label} className="v3-bar-row">
          <span className="v3-bar-label" style={d.win ? { color: '#FF7900' } : undefined}>{d.label}</span>
          <div className="v3-bar-track"><div className={`v3-bar-fill${d.win ? ' win' : ''}`} style={{ width: `${d.pct}%` }} /></div>
          <span className="v3-bar-value">{d.value}</span>
        </div>
      ))}
    </div>
  );
}

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      // The active section is the last one whose top has passed the line just below the sticky bars.
      const line = Math.min(220, window.innerHeight * 0.3);
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, [ids]);
  return active;
}

function useReadingProgress(ref: React.RefObject<HTMLElement | null>) {
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight * 0.6;
      setP(Math.min(1, Math.max(0, (window.innerHeight * 0.4 - r.top) / Math.max(1, total))));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, [ref]);
  return p;
}

function buildSections(study: CaseStudyItem, gallery: { src: string; alt: string; caption?: string }[], openImage: (i: number) => void): Section[] {
  const sections: Section[] = [];
  const process = study.process ?? [];
  const learned = process.find((p) => /what i learned/i.test(p.title));
  const steps = process.filter((p) => /^\d+\s*[—-]/.test(p.title));
  const other = process.filter((p) => p !== learned && !steps.includes(p));
  const [la, lb] = study.versionLabels ?? ['Before', 'After'];

  if (study.overview) sections.push({ id: 'overview', label: study.metrics ? 'Context' : 'Overview', node: <RichText text={study.overview} /> });
  if (study.featureVideo) {
    const v = study.featureVideo;
    sections.push({
      id: 'reel',
      label: v.label ?? 'Feature video',
      node: (
        <figure className="v3-reel">
          <video src={v.src} poster={v.poster} controls muted playsInline loop preload="metadata" />
          {v.caption && <figcaption>{v.caption}</figcaption>}
        </figure>
      ),
    });
  }
  if (study.challenge) sections.push({ id: 'challenge', label: study.metrics ? 'The problem' : 'The challenge', node: <RichText text={study.challenge} /> });

  if (study.solution || study.comparison) {
    sections.push({
      id: 'solution',
      label: study.comparison ? 'What I changed' : 'The solution',
      node: (
        <>
          {study.solution && <RichText text={study.solution} />}
          {study.comparison && (
            <div className="v3-table-wrap">
              <table className="v3-table v3-compare" style={{ minWidth: 680 }}>
                <thead><tr><th scope="col" style={{ width: 130 }}>Element</th><th scope="col">{la}</th><th scope="col" style={{ color: '#FF7900' }}>{lb}</th></tr></thead>
                <tbody>
                  {study.comparison.map((r) => (
                    <tr key={r.element}><th scope="row">{r.element}</th><td className="before">{r.before}</td><td className="after">{r.after}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      ),
    });
  }

  (study.tables ?? []).forEach((t) => {
    sections.push({
      id: t.id,
      label: t.label,
      node: (
        <>
          {t.summary && <RichText text={t.summary} />}
          <div className="v3-table-wrap">
            <table className="v3-table" style={{ minWidth: Math.max(560, t.columns.length * 120), fontSize: 15 }}>
              <thead>
                <tr>{t.columns.map((c, i) => <th key={c} scope="col" className={t.numeric?.includes(i) ? 'v3-num' : undefined}>{c}</th>)}</tr>
              </thead>
              <tbody>
                {t.rows.map((r) => (
                  <tr key={r.cells[0]} style={r.muted ? { opacity: 0.6 } : undefined}>
                    {r.cells.map((cell, i) =>
                      i === 0 ? (
                        <th key={i} scope="row" style={{ textTransform: 'none', letterSpacing: 0, fontSize: 15, color: r.highlight ? '#FF7900' : '#F5F1E8', fontWeight: r.highlight ? 700 : 600 }}>{cell}</th>
                      ) : (
                        <td key={i} className={t.numeric?.includes(i) ? 'v3-num' : undefined} style={{ color: r.highlight ? '#fff' : '#D6D3D1', fontWeight: r.highlight ? 700 : 400 }}>{cell}</td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {t.notes && <ul className="v3-notes">{t.notes.map((n) => <li key={n}>{renderInline(n)}</li>)}</ul>}
          {t.source && <p className="v3-source">{t.source}</p>}
        </>
      ),
    });
  });

  if (steps.length || other.length) {
    sections.push({
      id: 'process',
      label: 'Process',
      node: (
        <>
          {steps.length > 0 && (
            <div className="v3-steps">
              {steps.map((s, i) => (
                <div key={s.title} className="v3-step">
                  <span className="v3-step-num">{i + 1}</span>
                  <h3>{stripNumber(s.title)}</h3>
                  <p>{renderInline(s.body)}</p>
                </div>
              ))}
            </div>
          )}
          {other.map((o) => (
            <div key={o.title} className="v3-quote" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <span className="v3-label">{o.title}</span>
              <span style={{ fontSize: 19, fontWeight: 500 }}>{renderInline(o.body)}</span>
            </div>
          ))}
        </>
      ),
    });
  }

  if (study.resultsTable || study.results.length) {
    sections.push({
      id: 'results',
      label: 'Results',
      node: (
        <>
          <Bars study={study} />
          {study.resultsTable && (
            <div className="v3-table-wrap">
              <table className="v3-table" style={{ minWidth: 560, fontSize: 16 }}>
                <thead><tr><th scope="col">Metric</th><th scope="col" className="v3-num">{la}</th><th scope="col" className="v3-num">{lb}</th><th scope="col" className="v3-num">Change</th></tr></thead>
                <tbody>
                  {study.resultsTable.map((r) => (
                    <tr key={r.metric}>
                      <th scope="row" style={{ textTransform: 'none', letterSpacing: 0, fontSize: 16, color: '#fff', padding: '16px 12px 16px 24px' }}>{r.metric}</th>
                      <td className="v3-num" style={{ color: '#D6D3D1' }}>{r.before}</td>
                      <td className="v3-num">{r.after}</td>
                      <td className={`v3-num${r.highlight ? ' v3-change' : ''}`} style={r.highlight ? undefined : { color: '#A8A29E' }}>{r.change}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {study.resultsTable
            ? study.results.map((r, i) => <p key={i} className="v3-body" style={{ fontSize: 16 }}>{renderInline(r)}</p>)
            : (
              <ul className="v3-results">
                {study.results.map((r, i) => <li key={i}><CheckIcon />{renderInline(r)}</li>)}
              </ul>
            )}
        </>
      ),
    });
  }

  if (study.redesign) {
    const r = study.redesign;
    sections.push({
      id: 'redesign',
      label: r.label,
      node: (
        <>
          <RichText text={r.summary} />
          <div className="v3-ba">
            <figure className="v3-shot">
              <span className="v3-ba-tag">Before</span>
              <a href={r.before.src} target="_blank" rel="noopener noreferrer" aria-label="Open the before screenshot full size">
                <img src={r.before.src} alt={r.before.alt} loading="lazy" />
              </a>
              <figcaption>{r.before.caption}</figcaption>
            </figure>
            <figure className="v3-shot">
              <span className="v3-ba-tag after">After</span>
              <div className={r.after.tall ? 'v3-tall' : undefined} tabIndex={r.after.tall ? 0 : undefined} role={r.after.tall ? 'region' : undefined} aria-label={r.after.tall ? 'After screenshot, scrollable' : undefined}>
                <img src={r.after.src} alt={r.after.alt} loading="lazy" />
              </div>
              <figcaption>{r.after.caption}</figcaption>
            </figure>
          </div>
          <div className="v3-table-wrap">
            <table className="v3-table v3-compare" style={{ minWidth: 640 }}>
              <thead><tr><th scope="col" style={{ width: 150 }}>Above the fold</th><th scope="col">Before</th><th scope="col" style={{ color: '#FF7900' }}>After</th></tr></thead>
              <tbody>
                {r.changes.map((c) => (
                  <tr key={c.element}><th scope="row">{c.element}</th><td className="before">{c.before}</td><td className="after">{c.after}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          {r.beforeBelowFold && (
            <div className="v3-quote" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <span className="v3-label">Before, below the fold</span>
              <p className="v3-body" style={{ fontSize: 16 }}>
                The old page spent its space on the store, not the shoe — and sent shoppers away to other products:
              </p>
              <ol className="v3-notes" style={{ color: '#D6D3D1' }}>
                {r.beforeBelowFold.map((b) => <li key={b}>{b}</li>)}
              </ol>
            </div>
          )}
          <p className="v3-label">After, below the fold — in the order shoppers' doubts come up</p>
          <div className="v3-steps">
            {r.belowFold.map((b, i) => (
              <div key={b.title} className="v3-step" style={{ padding: 22 }}>
                <span className="v3-step-num">{i + 1}</span>
                <h3>{b.title}</h3>
                <p>{b.body}</p>
              </div>
            ))}
          </div>
          {r.note && <p className="v3-source">{r.note}</p>}
        </>
      ),
    });
  }

  if (study.earlySignal) {
    const e = study.earlySignal;
    sections.push({
      id: 'signal',
      label: 'Early signal',
      node: (
        <>
          <RichText text={e.summary} />
          <div className="v3-metrics">
            {e.cards.map((c) => (
              <div key={c.label} className="v3-metric" style={{ padding: 22 }}>
                <span className="v3-label">{c.label}</span>
                <span className="v3-metric-value" style={{ fontSize: 36, color: c.accent ? '#FF7900' : '#F5F1E8' }}>{c.value}</span>
                <span className="v3-muted" style={{ fontSize: 14, lineHeight: 1.5 }}>{c.detail}</span>
              </div>
            ))}
          </div>
          <div className="v3-table-wrap">
            <table className="v3-table" style={{ minWidth: 520, fontSize: 16 }}>
              <thead>
                <tr><th scope="col">{e.columns[0]}</th><th scope="col" className="v3-num">{e.columns[1]}</th><th scope="col" className="v3-num">{e.columns[2]}</th></tr>
              </thead>
              <tbody>
                {e.rows.map((r) => (
                  <tr key={r.name}>
                    <th scope="row" style={{ textTransform: 'none', letterSpacing: 0, fontSize: 16, color: r.highlight ? '#FF7900' : '#F5F1E8', fontWeight: r.highlight ? 700 : 600, padding: '16px 12px 16px 24px' }}>{r.name}</th>
                    <td className={`v3-num${r.highlight ? ' v3-change' : ''}`} style={r.highlight ? undefined : { color: '#D6D3D1' }}>{r.a}</td>
                    <td className="v3-num" style={{ color: '#D6D3D1' }}>{r.b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="v3-notes">{e.notes.map((n) => <li key={n}>{n}</li>)}</ul>
          <p className="v3-source">{e.source}</p>
        </>
      ),
    });
  }

  if (study.insights) {
    sections.push({
      id: 'why',
      label: study.metrics || study.resultsTable ? 'Why it worked' : 'Why these changes',
      node: (
        <div className="v3-steps">
          {study.insights.map((s, i) => (
            <div key={s.title} className="v3-step">
              <span className="v3-step-num">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      ),
    });
  }

  if (study.testing) {
    sections.push({
      id: 'testing',
      label: 'How it was tested',
      node: (
        <>
          <RichText text={study.testing.summary} />
          <div className="v3-facts-grid">
            {study.testing.facts.map((f) => (
              <div key={f.label} className="v3-fact"><span className="v3-label">{f.label}</span><span>{f.value}</span></div>
            ))}
          </div>
          <ul className="v3-notes">{study.testing.notes.map((n, i) => <li key={i}>{n}</li>)}</ul>
        </>
      ),
    });
  }

  if (study.funnel) {
    const f = study.funnel;
    const top = f.steps[0]?.users || 1;
    const nf = new Intl.NumberFormat('en-US');
    sections.push({
      id: 'funnel',
      label: 'Full funnel',
      node: (
        <>
          <RichText text={f.summary} />
          <div className="v3-funnel" role="img" aria-label={f.steps.map((s) => `${s.label} ${nf.format(s.users)}`).join(', ')}>
            {f.steps.map((s, i) => {
              const prev = f.steps[i - 1];
              const rate = prev ? (s.users / prev.users) * 100 : 100;
              const leak = prev ? 100 - rate : 0;
              return (
                <div key={s.label} className="v3-funnel-row">
                  <span className="v3-funnel-step">{i + 1}</span>
                  <span className="v3-funnel-label">{s.label}</span>
                  <div className="v3-funnel-track">
                    <div className={`v3-funnel-fill${i === 0 ? ' first' : ''}`} style={{ width: `${Math.max((s.users / top) * 100, 1.5)}%` }} />
                  </div>
                  <span className="v3-funnel-users">{nf.format(s.users)}</span>
                  <span className={`v3-funnel-rate${leak >= 80 ? ' leak' : ''}`}>
                    {prev ? `${rate.toFixed(1)}% on` : 'Start'}
                  </span>
                </div>
              );
            })}
          </div>
          {f.screenshot && (
            <figure className="v3-shot">
              <a href={f.screenshot.src} target="_blank" rel="noopener noreferrer" aria-label="Open the Heatmap.com funnel screenshot full size">
                <img src={f.screenshot.src} alt={f.screenshot.alt} loading="lazy" />
              </a>
              <figcaption>{f.screenshot.caption}</figcaption>
            </figure>
          )}
          <div className="v3-metrics">
            {f.callouts.map((c) => (
              <div key={c.label} className="v3-metric" style={{ padding: 22 }}>
                <span className="v3-label">{c.label}</span>
                <span className="v3-metric-value" style={{ fontSize: 36, color: c.accent ? '#FF7900' : '#F5F1E8' }}>{c.value}</span>
                <span className="v3-muted" style={{ fontSize: 14, lineHeight: 1.5 }}>{c.detail}</span>
              </div>
            ))}
          </div>
          <div className="v3-quote" style={{ display: 'flex', flexDirection: 'column', gap: 10, borderColor: '#FF7900' }}>
            <span className="v3-label" style={{ color: '#FF7900' }}>{study.redesign ? 'What it pointed to' : 'Next test'}</span>
            <span style={{ fontSize: 18, fontWeight: 500, lineHeight: 1.6 }}>{renderInline(f.nextTest)}</span>
          </div>
          <p className="v3-source">{f.source}</p>
        </>
      ),
    });
  }

  if (gallery.length) {
    sections.push({
      id: 'gallery',
      label: 'Gallery',
      node: (
        <div className="v3-figure-grid">
          {gallery.map((g, i) => (
            <figure key={g.src + i} className="v3-figure">
              <button type="button" onClick={() => openImage(i)} aria-label={`Open image: ${g.alt}`}>
                <img src={g.src} alt={g.alt} loading="lazy" />
              </button>
              {g.caption && <figcaption>{g.caption}</figcaption>}
            </figure>
          ))}
        </div>
      ),
    });
  }

  if (study.videoUrl) {
    sections.push({
      id: 'video',
      label: 'Video',
      node: (
        <div className="v3-video">
          <iframe src={study.videoUrl} title={`${study.client} demo video`} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
        </div>
      ),
    });
  }

  if (learned) sections.push({ id: 'learned', label: 'What I learned', node: <RichText text={learned.body} /> });
  return sections;
}

export default function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const study = slug ? getCaseStudyBySlug(slug) : undefined;
  const [preview, setPreview] = useState<number | null>(null);

  useEffect(() => { window.scrollTo({ top: 0 }); setPreview(null); }, [slug]);
  useEffect(() => {
    if (study) document.title = `${study.title.split(' — ')[0]} case study — Lovely Gucor`;
    return () => { document.title = 'Gucor Portfolio'; };
  }, [study]);

  const hero = study ? study.thumbnail ?? study.images[0]?.src : undefined;
  const heroCaption = study?.images.find((i) => i.src === hero)?.caption;
  const gallery = useMemo(() => {
    if (!study) return [];
    const imgs = study.hideHero ? study.images : study.images.filter((i) => i.src !== hero);
    const carousel = (study.carouselImages ?? []).map((c) => ({ src: c.src, alt: c.alt ?? `${study.client} screen`, caption: undefined as string | undefined }));
    return [...imgs, ...carousel];
  }, [study, hero]);

  const sections = useMemo(() => (study ? buildSections(study, gallery, setPreview) : []), [study, gallery]);
  const ids = useMemo(() => sections.map((s) => s.id), [sections]);
  const active = useActiveSection(ids);
  const articleRef = useRef<HTMLDivElement>(null);
  const tocRef = useRef<HTMLOListElement>(null);
  const progress = useReadingProgress(articleRef);

  // Keep the active chip visible in the horizontal mobile bar.
  useEffect(() => {
    const list = tocRef.current;
    const link = list?.querySelector<HTMLElement>('a.active');
    if (!list || !link || list.scrollWidth <= list.clientWidth) return;
    const lr = list.getBoundingClientRect(), r = link.getBoundingClientRect();
    list.scrollLeft += r.left - lr.left - (lr.width - r.width) / 2;
  }, [active]);

  if (!study) {
    return (
      <div className="v3-container v3-notfound">
        <p className="v3-eyebrow">404</p>
        <h1 className="v3-h2">That case study doesn't exist.</h1>
        <Link to="/#work" className="v3-btn v3-btn-primary"><ArrowLeft /> BACK TO WORK</Link>
      </div>
    );
  }

  const index = caseStudiesData.findIndex((c) => c.slug === study.slug);
  const next = caseStudiesData[(index + 1) % caseStudiesData.length];
  const prev = caseStudiesData[(index - 1 + caseStudiesData.length) % caseStudiesData.length];
  const [mainTitle, subTitle] = study.title.split(' — ');
  const externalLink = study.liveUrl ?? study.figmaUrl;

  return (
    <article>
      <div className="v3-container" style={{ paddingTop: 24 }}>
        <Link to="/#work" className="v3-back"><ArrowLeft /> All work</Link>
      </div>

      <header className="v3-container v3-cs-head" style={{ paddingTop: 48 }}>
        <p className="v3-eyebrow">Case study {pad(index + 1)}{study.discipline ? ` · ${study.discipline}` : ''}</p>
        <p className="v3-cs-kicker">Behind the pretty pixels.</p>
        <h1>{mainTitle}{subTitle && <> — <span className={study.metrics ? 'v3-accent' : undefined}>{subTitle}</span></>}</h1>
        <p className="v3-cs-tagline">{study.tagline}</p>
        <MetaRow study={study} />
      </header>

      {study.metrics && (
        <section aria-labelledby="impact-title" className="v3-container" style={{ paddingBottom: 56, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <h2 id="impact-title" className="v3-label">Impact at a glance{study.testing ? ' · split test' : ''}{study.versionLabels ? `, ${study.versionLabels[0]} → ${study.versionLabels[1]}` : ''}</h2>
          <div className="v3-metrics">
            {study.metrics.map((m) => (
              <div key={m.label} className="v3-metric">
                <span className="v3-metric-value">{m.value}</span>
                <span className="v3-metric-label">{m.label}</span>
                {m.detail && <span className="v3-muted" style={{ fontSize: 14 }}>{m.detail}</span>}
              </div>
            ))}
          </div>
          {study.sourceNote && <p className="v3-source">{study.sourceNote}</p>}
        </section>
      )}

      {hero && !study.hideHero && (
        <figure className="v3-container v3-cs-hero">
          <img src={hero} fetchPriority="high" decoding="async" alt={study.images.find((i) => i.src === hero)?.alt ?? `${study.client} hero image`} />
          {heroCaption && <figcaption>{heroCaption}</figcaption>}
        </figure>
      )}

      <div className="v3-container v3-cs-layout">
        <nav aria-label="On this page" className="v3-toc">
          <p className="v3-label v3-toc-title">On this page</p>
          <ol ref={tocRef}>
            {sections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} aria-current={active === s.id ? 'location' : undefined} className={active === s.id ? 'active' : undefined} onClick={(e) => { e.preventDefault(); document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' }); }}>
                  <span className="v3-toc-num">{pad(i + 1)}</span>{s.label}
                </a>
              </li>
            ))}
          </ol>
          <div className="v3-toc-progress" aria-hidden="true"><span style={{ transform: `scaleX(${progress})` }} /></div>
          {isRealLink(externalLink) && (
            <a href={externalLink} target="_blank" rel="noopener noreferrer" className="v3-btn v3-btn-outline v3-toc-cta">
              {study.liveUrl ? 'VIEW LIVE PAGE' : 'OPEN FIGMA FILE'} <ArrowUpRight size={16} />
            </a>
          )}
        </nav>
        <div className="v3-article" ref={articleRef}>
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} aria-labelledby={`h-${s.id}`}>
              <p className="v3-eyebrow">{pad(i + 1)}</p>
              <h2 id={`h-${s.id}`}>{s.label}</h2>
              {s.node}
            </section>
          ))}
        </div>
      </div>

      {next && next.slug !== study.slug && (
        <nav aria-label="More case studies" className="v3-next">
          <div className="v3-container v3-next-grid">
            <Link to={`/case-study/${prev.slug}`} className="v3-next-link prev">
              <span className="v3-next-arrow"><ArrowLeft size={22} /></span>
              <span className="v3-next-text">
                <span className="v3-label">Previous · {pad(caseStudiesData.indexOf(prev) + 1)}</span>
                <span className="v3-next-title">{prev.title.split(' — ')[0]}</span>
              </span>
            </Link>
            <Link to={`/case-study/${next.slug}`} className="v3-next-link next">
              <span className="v3-next-text">
                <span className="v3-label">Next · Case study {pad(caseStudiesData.indexOf(next) + 1)}</span>
                <span className="v3-next-title">{next.title.split(' — ')[0]}</span>
              </span>
              <span className="v3-next-arrow"><ArrowRight size={26} /></span>
            </Link>
          </div>
        </nav>
      )}

      {preview !== null && gallery.length > 0 && (
        <Lightbox images={gallery.map((g) => g.src)} index={preview} onChange={setPreview} onClose={() => setPreview(null)} title={study.client} />
      )}
    </article>
  );
}
