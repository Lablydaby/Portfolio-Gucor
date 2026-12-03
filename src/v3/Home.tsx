import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { SiReact, SiTypescript, SiTailwindcss, SiFigma, SiGithub, SiHtml5, SiCss3, SiCanva } from 'react-icons/si';
import type { IconType } from 'react-icons';
import { caseStudiesData } from '../data/caseStudies';
import type { CaseStudyItem } from '../data/caseStudies';
import { projects } from '../data/projects';
import type { Project } from '../data/projects';
import portraitImage from '../imgs/Lably1.jpg';
import ProjectModal from './ProjectModal';
import { SiteCard } from './SiteShowcase';
import { sites } from '../data/sites';
import { useHashScroll } from './Layout';
import { ArrowRight, ArrowUpRight, ArrowDownRight, Asterisk, SOCIAL } from './shared';

const pad = (n: number) => String(n).padStart(2, '0');
const cover = (c: CaseStudyItem) => c.thumbnail ?? c.images[0]?.src;

/* ---------------- Hero ---------------- */
function Hero() {
  return (
    <section aria-labelledby="hero-title" className="v3-container lg-hero">
      <div className="lg-hero-main">
                <p className="lg-hero-hi">Hi, I'm Lovely. Yes, that's my actual name.</p>
        <h1 id="hero-title">
          <span className="lg-rise">Less noise.</span>
          <span className="lg-rise">
            <span className="lg-underline">More meaning.
              <svg aria-hidden="true" viewBox="0 0 600 40" preserveAspectRatio="none"><path d="M4 26 C 120 8, 260 6, 380 16 S 560 30, 596 12" fill="none" stroke="#FF7900" strokeWidth="7" strokeLinecap="round" /></svg>
            </span>
          </span>
          <span className="lg-rise">Better design.</span>
        </h1>
        <p className="lg-hero-lede">I design interfaces, then build them myself, so nothing gets lost between the mockup and the live page. Product UI, ecommerce pages, emails, and the little details that make people click.</p>
        <div className="v3-actions">
          <Link to="/#work" className="v3-btn v3-btn-primary">Explore my work <ArrowUpRight /></Link>
          <Link to="/#about" className="v3-btn v3-btn-ghost">Get to know me <ArrowDownRight /></Link>
        </div>
      </div>
      <div className="lg-hero-art" aria-hidden="true">
        <svg viewBox="-260 -260 520 520">
          <ellipse cx="0" cy="0" rx="250" ry="92" fill="none" stroke="#595959" strokeWidth="1.5" transform="rotate(-24)" />
          <ellipse cx="0" cy="0" rx="250" ry="92" fill="none" stroke="#414141" strokeWidth="1.5" transform="rotate(38)" />
          <g className="lg-spin">
            <g fill="#FF7900">
              {[0, 45, 90, 135].map((r) => <rect key={r} x="-26" y="-170" width="52" height="340" rx="26" transform={`rotate(${r})`} />)}
            </g>
          </g>
          <circle cx="228" cy="-102" r="7" fill="#FFC09A" />
          <circle cx="-196" cy="160" r="5" fill="#F5F1E8" />
        </svg>
        <span className="lg-sticker">PIXELS WITH<br />PURPOSE.</span>
      </div>
    </section>
  );
}

const MARQUEE = ['Design', 'Develop', 'Experiment', 'UI/UX', 'Product', 'CRO', 'Frontend'];
function Marquee() {
  const words = [...MARQUEE, ...MARQUEE, ...MARQUEE, ...MARQUEE];
  return (
    <div className="lg-marquee" aria-hidden="true">
      <div className="lg-marquee-band">
        <div className="lg-marquee-track">
          {words.map((w, i) => <span key={i}>{w.toUpperCase()}<Asterisk size={20} color="#FF7900" weight={34} /></span>)}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Selected work ---------------- */
const FEATURED_SLUG = 'hike-barefoot-cro';
const ROW_ORDER = ['hike-listicle-program', 'hike-product-page-redesign', 'email-marketing', 'edutrack-student-records', 'datastructar-ar-learning', 'certifi-brand-identity'];
// One-line outcomes, all taken from the case studies' own verified numbers.
const OUTCOME: Record<string, string> = {
  'hike-listicle-program': '8 listicles live. P07 brings in 77% of listicle revenue with 32% click-through.',
  'hike-product-page-redesign': '1.65 pairs per order in its first full month, vs 1.15–1.42 on other shoe pages.',
  'email-marketing': '$626K from the top 9 Klaviyo campaigns — $172K from one launch email.',
};
const shortTitle = (c: CaseStudyItem) => c.title.split(' — ')[0];

function Featured({ study }: { study: CaseStudyItem }) {
  const [a, , c] = study.metrics ?? [];
  return (
    <article className="lg-feature">
      <Link to={`/case-study/${study.slug}`} className="lg-feature-media" tabIndex={-1} aria-hidden="true">
        <img src={cover(study)} alt="" />
      </Link>
      <div className="lg-feature-body">
        <p className="v3-eyebrow">Project 01 · {study.discipline} · Design &amp; development</p>
        <h3>{study.title}</h3>
        <p>I rewrote and rebuilt the opening of HIKE's top listicle, then split-tested it against the original across 181.7K sessions. V2 won and now gets all the traffic.</p>
        {a && c && (
          <dl className="lg-feature-stats">
            <div><dt>{a.label}</dt><dd>{a.value}</dd></div>
            <div><dt>{c.label}</dt><dd>{c.value}</dd></div>
          </dl>
        )}
        <Link to={`/case-study/${study.slug}`} className="v3-btn v3-btn-primary">Read the case study <ArrowRight /></Link>
      </div>
    </article>
  );
}

function SelectedWork() {
  const featured = caseStudiesData.find((c) => c.slug === FEATURED_SLUG);
  const rows = [
    ...ROW_ORDER.map((slug) => caseStudiesData.find((c) => c.slug === slug)).filter((c): c is CaseStudyItem => !!c),
    ...caseStudiesData.filter((c) => c.slug !== FEATURED_SLUG && !ROW_ORDER.includes(c.slug)),
  ];
  return (
    <section id="work" aria-labelledby="work-title" className="lg-section lg-work">
      <div className="v3-container lg-inner">
        <div className="lg-head">
          <div>
            <p className="v3-eyebrow">01 / Selected work</p>
            <h2 id="work-title" className="v3-h2">Less talking. <span className="v3-serif">More showing.</span></h2>
          </div>
          <dl className="lg-facts">
            <div><dt>Case studies</dt><dd>{caseStudiesData.length}</dd></div>
            <div><dt>Live sites</dt><dd>{sites.length}</dd></div>
            <div><dt>Builds</dt><dd>{projects.length}</dd></div>
            <div><dt>Focus</dt><dd>Product · UX/UI · CRO</dd></div>
          </dl>
        </div>
        {featured && <Featured study={featured} />}
        <ol className="lg-rows">
          {rows.map((s, i) => (
            <li key={s.slug}>
              <Link to={`/case-study/${s.slug}`} className="lg-row">
                <span className="lg-row-num">{pad(i + 2)}</span>
                <span className="lg-row-thumb"><img src={cover(s)} alt="" loading="lazy" /></span>
                <span className="lg-row-text">
                  <span className="lg-row-meta">{[s.discipline, s.year].filter(Boolean).join(' · ')}</span>
                  <span className="lg-row-title">{shortTitle(s)}</span>
                  <span className="lg-row-outcome">{OUTCOME[s.slug] ?? s.tagline}</span>
                </span>
                <span className="lg-row-go" aria-hidden="true"><ArrowUpRight size={20} /></span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- Websites ---------- */
function Websites() {
  return (
    <section id="websites" aria-labelledby="websites-title" className="lg-section lg-deep">
      <div className="v3-container lg-inner">
        <div className="lg-head">
          <div>
            <p className="v3-eyebrow">02 / Live sites</p>
            <h2 id="websites-title" className="v3-h2">Shipped, <span className="v3-serif lg-accent-serif">scrolling.</span></h2>
          </div>
          <p className="lg-head-note">Real pages, recorded top to bottom on desktop and mobile. Hover a frame to pause it.</p>
        </div>
        <div className="v3-sites">
          {sites.map((s, i) => <SiteCard key={s.url} site={s} index={i} featured />)}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Lab: highlights + full work index ---------------- */
const CATEGORY_ORDER = ['Website', 'Mobile App', 'Web App', 'Email Design', 'Graphic Design'];
const LAB_PICKS: { title: string; flex: string; height: number }[] = [
  { title: 'Gaming Visual Assets', flex: '2 1 520px', height: 360 },
  { title: 'PathViz', flex: '1 1 300px', height: 360 },
  { title: 'Social Media Campaign', flex: '1 1 260px', height: 260 },
  { title: 'Logo Design Portfolio', flex: '1 1 260px', height: 260 },
  { title: 'ECommerce', flex: '1.6 1 360px', height: 260 },
];

function Lab() {
  const [filter, setFilter] = useState('All');
  const [open, setOpen] = useState<Project | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    const ordered = CATEGORY_ORDER.filter((c) => unique.includes(c));
    return ['All', ...ordered, ...unique.filter((c) => !CATEGORY_ORDER.includes(c))];
  }, []);
  const shown = filter === 'All' ? projects : projects.filter((p) => p.category === filter);
  const picks = LAB_PICKS.map((l) => ({ ...l, project: projects.find((p) => p.title === l.title) })).filter((l) => l.project);

  return (
    <section id="lab" aria-labelledby="lab-title" className="lg-section lg-deep">
      <div className="v3-container lg-inner">
        <div className="lg-head">
          <div>
            <p className="v3-eyebrow">05 / Lab</p>
            <h2 id="lab-title" className="v3-h2">The experimental <span className="v3-serif lg-accent-serif">stuff.</span></h2>
          </div>
          <p className="lg-head-note">Graphic design, side builds and visual experiments. Open any of them for the full gallery.</p>
        </div>

        <div className="lg-lab">
          {picks.map(({ project, flex, height }) => (
            <button key={project!.title} type="button" className="lg-lab-item" style={{ flex }} onClick={() => setOpen(project!)}>
              <span className="lg-lab-media" style={{ height }}><img src={project!.image} alt="" loading="lazy" /></span>
              <span className="lg-lab-cap"><span>{project!.title}</span><span>{(project!.subcategory ?? project!.category).toUpperCase()}</span></span>
            </button>
          ))}
        </div>

        <div id="index" className="lg-sub-head">
          <h3>Full index</h3>
          <p className="v3-index-meta" aria-live="polite">Showing {shown.length} of {projects.length}</p>
        </div>

        <div role="group" aria-label="Filter by category" className="v3-chips">
          {categories.map((c) => (
            <button key={c} type="button" className="v3-filter" aria-pressed={filter === c} onClick={() => setFilter(c)}>
              {c}
              <span className="v3-filter-count">{c === 'All' ? projects.length : projects.filter((p) => p.category === c).length}</span>
            </button>
          ))}
        </div>

        <div className="v3-table-wrap">
          <table className="v3-table v3-index-table">
            <thead>
              <tr>
                <th scope="col">No.</th>
                <th scope="col">Project</th>
                <th scope="col">Category</th>
                <th scope="col">Tools</th>
                <th scope="col"><span style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>Open</span></th>
              </tr>
            </thead>
            <tbody>
              {shown.map((p, i) => (
                <tr key={p.title} className="v3-index-row" onClick={() => setOpen(p)}>
                  <td className="v3-index-no v3-mono">{pad(i + 1)}</td>
                  <td>
                    <div className="v3-index-project">
                      <img className="v3-index-thumb" src={p.image} alt="" loading="lazy" />
                      <div>
                        <div className="v3-index-title">{p.title}</div>
                        <div className="v3-index-blurb">{p.description}</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="v3-chip v3-chip-soft">{p.subcategory ?? p.category}</span></td>
                  <td className="v3-index-tools">{p.technologies.join(', ')}</td>
                  <td>
                    <button type="button" className="v3-index-open" aria-label={`Open ${p.title}`} onClick={(e) => { e.stopPropagation(); setOpen(p); }}>
                      <ArrowUpRight />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {open && <ProjectModal project={open} onClose={() => setOpen(null)} />}
    </section>
  );
}

/* ---------------- Process ---------------- */
const STEPS = [
  { title: 'Discover', text: 'Read the data before the brief: funnels, heatmaps, support tickets and the people doing the work.', tools: 'Heatmap · Shopify · interviews' },
  { title: 'Design', text: 'Wireframes to hi-fi in Figma, with a system behind every screen so it scales past the first page.', tools: 'Figma · design systems' },
  { title: 'Build', text: 'I ship what I design: React front ends, Shopify and Replo pages, Klaviyo emails.', tools: 'React · Tailwind · Replo' },
  { title: 'Optimize', text: 'Split-test, measure, keep the winner. Results in conversion rate, not opinions.', tools: 'A/B tests · Intelligems' },
];

function Process() {
  return (
    <section aria-labelledby="process-title" className="lg-section lg-paper">
      <div className="v3-container lg-inner">
        <div className="lg-head">
          <div>
            <p className="v3-eyebrow">04 / Process &amp; capabilities</p>
            <h2 id="process-title" className="v3-h2">From idea to a digital <span className="v3-serif">experience.</span></h2>
          </div>
        </div>
        <ol className="lg-steps">
          {STEPS.map((st, i) => (
            <li key={st.title}>
              <span className="lg-step-num"><Asterisk size={14} color="#FF7900" weight={34} />{pad(i + 1)}</span>
              <h3>{st.title}</h3>
              <p>{st.text}</p>
              <p className="lg-tools">{st.tools}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------- About ---------------- */
const iconNode = (Icon: IconType) => React.createElement(Icon as React.ComponentType<{ size?: number; 'aria-hidden'?: boolean }>, { size: 16, 'aria-hidden': true });
const TOOLKIT: { name: string; icon?: IconType }[] = [
  { name: 'Figma', icon: SiFigma },
  { name: 'React', icon: SiReact },
  { name: 'TypeScript', icon: SiTypescript },
  { name: 'Tailwind CSS', icon: SiTailwindcss },
  { name: 'HTML5', icon: SiHtml5 },
  { name: 'CSS3', icon: SiCss3 },
  { name: 'GitHub', icon: SiGithub },
  { name: 'Canva', icon: SiCanva },
  { name: 'Replo' },
  { name: 'Shopify' },
  { name: 'Unity' },
  { name: 'Illustrator' },
  { name: 'Photoshop' },
];

const CAREER = [
  { years: '2026', role: 'UI/UX Developer', org: 'HIKE Footwear', text: 'Designed and developed high-converting landing pages, product pages, listicles, emails and advertorials, and supported CRO through UX improvements and design iterations.' },
  { years: '2025 – 2026', role: 'UI/UX Developer', org: 'Legadel', text: 'End-to-end web design, from layouts and design systems built from scratch to polished front-end development.' },
  { years: '2024 – 2025', role: 'UI/UX Developer', org: 'HQZEN', text: 'Templated and designed web pages, and fixed front-end bugs.' },
  { years: '2023 – 2024', role: 'Graphic Template Designer', org: 'CapCut', text: 'Designed graphic templates.' },
  { years: '2023 – 2024', role: 'Graphic Designer', org: 'GCMART', text: 'Managed and produced publications for daily posting.' },
  { years: '2022 – 2023', role: 'Social Media Manager & Graphic Designer', org: 'Cebu Home Improvements', text: 'Managed social media and designed the graphics for it.' },
  { years: '2021 – 2022', role: 'Web Designer & Front-end Developer Intern', org: 'MYT Softdev Solutions', text: 'Designed and developed web pages.' },
];

const CORE_SKILLS = ['UI/UX strategy & design', 'Front-end web development', 'Responsive web interfaces', 'Graphic & visual design', 'Creative Suite'];

function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="lg-section">
      <div className="v3-container lg-inner">
        <div className="lg-about">
          <figure className="lg-portrait">
            <img src={portraitImage} alt="Lovely Shane Gucor smiling, in a lace top and woven sash" loading="lazy" />
            <span className="lg-sticker" aria-hidden="true">design × code<br />× creativity</span>
          </figure>
          <div className="lg-about-main">
            <p className="v3-eyebrow">03 / About</p>
            <h2 id="about-title" className="v3-h2">A little creative. A little technical. <span className="v3-serif lg-accent-serif">A lot curious.</span></h2>
            <p className="lg-about-lead">
              I live in the gap between the Figma file and the browser, and I like closing it.
            </p>
            <p className="v3-body">
              I'm Lovely, a UI/UX developer and graphic designer with 5+ years of turning ideas into things people can click. Most recently that meant HIKE Footwear: landing pages, listicles and emails built to sell shoes, then tweaked until they did. Before that, web design at Legadel and HQZEN, and graphic design at CapCut.
            </p>
            <dl className="lg-about-facts">
              <div><dt>Most recently</dt><dd>UI/UX Developer, HIKE Footwear</dd></div>
              <div><dt>Experience</dt><dd>5+ years</dd></div>
              <div><dt>Education</dt><dd>BS Computer Science, UP Cebu · Cum Laude</dd></div>
              <div><dt>Based in</dt><dd>Cebu, PH</dd></div>
            </dl>
            <div className="v3-actions">
              <a href={SOCIAL.resume} download className="v3-btn v3-btn-ghost">Download resume <ArrowDownRight /></a>
            </div>
          </div>
        </div>

        <div className="lg-cv">
          <div className="lg-cv-block lg-cv-career">
            <h3 className="v3-label">Career</h3>
            <ol className="lg-timeline">
              {CAREER.map((c) => (
                <li key={c.org}>
                  <span className="lg-tl-years">{c.years}</span>
                  <div className="lg-tl-body">
                    <p className="lg-tl-role">{c.role} <span>· {c.org}</span></p>
                    <p className="lg-tl-text">{c.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="lg-cv-side">
            <div className="lg-cv-block">
              <h3 className="v3-label">Education</h3>
              <div className="lg-edu">
                <p className="lg-tl-years">2021 – 2025</p>
                <p className="lg-tl-role">BS Computer Science <span>· University of the Philippines Cebu</span></p>
                <ul className="lg-edu-notes">
                  <li>Graduated cum laude</li>
                  <li>Marketing Director, UP Computer Science Guild</li>
                </ul>
              </div>
              <div className="lg-edu">
                <p className="lg-tl-years">2019 – 2021</p>
                <p className="lg-tl-role">STEM, majored in ICT <span>· Science and Technology Education Center</span></p>
                <ul className="lg-edu-notes">
                  <li>Contributor to KAMPILAN, an offline learning app</li>
                </ul>
              </div>
            </div>
            <div className="lg-cv-block">
              <h3 className="v3-label">Core skills</h3>
              <ul className="lg-does">
                {CORE_SKILLS.map((k) => <li key={k}>{k}</li>)}
              </ul>
            </div>
            <div className="lg-cv-block">
              <h3 className="v3-label">Toolkit</h3>
              <div className="v3-chips">
                {TOOLKIT.map((t) => <span key={t.name} className="v3-tool">{t.icon && iconNode(t.icon)}{t.name}</span>)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Contact (same Formspree form as v2) ---------------- */
const FORMSPREE_FORM_ID = 'mnjzwvkg';

function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_FORM_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) { setStatus('success'); setForm({ name: '', email: '', message: '' }); }
      else setStatus('error');
    } catch { setStatus('error'); }
  };

  const busy = status === 'sending';
  return (
    <section id="contact" aria-labelledby="contact-title" className="lg-section lg-contact-sec">
      <div className="v3-container lg-inner">
        <div className="lg-contact">
          <div className="lg-contact-main">
            <p className="v3-eyebrow lg-avail"><span className="lg-avail-dot" aria-hidden="true" />06 / Contact · Available for new work</p>
            <h2 id="contact-title">Let's make something <span className="v3-serif">worth clicking.</span></h2>
            <p>Open to product, UX/UI and ecommerce work. Send a note here or email me directly; I reply within 24 hours.</p>
            <ul className="lg-contact-cards">
              {[
                { label: 'Email', value: SOCIAL.email, href: `mailto:${SOCIAL.email}`, ext: false },
                { label: 'LinkedIn', value: 'Lovely Shane Gucor', href: SOCIAL.linkedin, ext: true },
                { label: 'GitHub', value: '@Lablydaby', href: SOCIAL.github, ext: true },
              ].map((c) => (
                <li key={c.label}>
                  <a href={c.href} className="lg-contact-card" {...(c.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                    <span className="lg-contact-card-label">{c.label}<ArrowUpRight size={18} /></span>
                    <span className="lg-contact-card-value">{c.value}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <form className="v3-form" onSubmit={submit} aria-label="Contact form">
            <div className="v3-field">
              <label htmlFor="c-name">Name</label>
              <input id="c-name" name="name" autoComplete="name" required disabled={busy} value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
            </div>
            <div className="v3-field">
              <label htmlFor="c-email">Email</label>
              <input id="c-email" name="email" type="email" autoComplete="email" required disabled={busy} value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
            </div>
            <div className="v3-field">
              <label htmlFor="c-message">Message</label>
              <textarea id="c-message" name="message" required disabled={busy} value={form.message} onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))} />
            </div>
            <div className="v3-actions" style={{ alignItems: 'center' }}>
              <button type="submit" className="v3-btn v3-btn-primary" disabled={busy}>{busy ? 'Sending…' : 'Send message'} <ArrowRight /></button>
              <p className={`v3-form-status${status === 'success' ? ' ok' : status === 'error' ? ' err' : ''}`} role="status">
                {status === 'success' && "Thanks! Your message was sent. I'll get back to you soon."}
                {status === 'error' && `Something went wrong. Please try again or email ${SOCIAL.email} directly.`}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  useHashScroll();
  return (
    <>
      <Hero />
      <Marquee />
      <SelectedWork />
      <Websites />
      <About />
      <Process />
      <Lab />
      <Contact />
    </>
  );
}
