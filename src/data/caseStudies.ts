import mockupImage from '../imgs/Mockup.webp';
import beforeImage from '../imgs/1Before.webp';
import afterImage from '../imgs/1After.webp';
import Detail1 from '../imgs/Detail1.webp';
import Detail2 from '../imgs/Detail2.webp';
import Detail3 from '../imgs/Detail3.webp';
import Detail4 from '../imgs/Detail4.webp';
import Detail5 from '../imgs/Detail5.webp';
import Detail6 from '../imgs/Detail6.webp';
import Detail7 from '../imgs/Detail7.webp';
import Detail8 from '../imgs/Detail8.webp';
import dataStructARImage from '../imgs/datastructar-cover.webp';
import ar1 from '../imgs/ar1.webp';
import ar2 from '../imgs/ar2.webp';
import ar3 from '../imgs/ar3.webp';
import ar4 from '../imgs/ar4.webp';
import ar5 from '../imgs/ar5.webp';
import certifiThumbnail from '../imgs/Thumbnail3.webp';
import CF1 from '../imgs/CF1.webp';
import CF2 from '../imgs/CF2.webp';
import CF3 from '../imgs/CF3.webp';
import CF4 from '../imgs/CF4.webp';
import CF5 from '../imgs/CF5.webp';
import CF6 from '../imgs/CF6.webp';
import CF7 from '../imgs/CF7.webp';
import CF8 from '../imgs/CF8.webp';
import CF9 from '../imgs/CF9.webp';
import hikeV2Image from '../imgs/hike-v2.webp';
import hikeFunnelImage from '../imgs/hike-funnel-heatmap.webp';
import hikePdpBefore from '../imgs/hike-pdp-before.webp';
import hikePdpAfter from '../imgs/site-hike-iconic-evo.webp';
import emailValenza from '../imgs/email-hike-valenza.webp';
import emailSenior from '../imgs/email-hike-senior-sale.webp';
import emailRecap from '../imgs/email-hike-2024-recap.webp';
import emailKathleen from '../imgs/email-hike-spotlight-kathleen.webp';
import emailJoyce from '../imgs/email-hike-spotlight-joyce.webp';
import emailJames from '../imgs/email-hike-spotlight-james.webp';
import emailKachava from '../imgs/email-kachava.webp';
import emailBeardo from '../imgs/email-beardo.webp';
import emailStarbucks from '../imgs/email-starbucks-mocha.webp';
import emailSpaceCannon from '../imgs/email-space-cannon.webp';
import emailCanine from '../imgs/email-canine-cravers-prime-day.webp';
import bfcmVideo from '../videos/bfcm-2026-feature.mp4';
import bfcmPoster from '../imgs/bfcm-2026-poster.webp';
import type { CarouselImageItem } from '../components/Carousel';

export type { CarouselImageItem };
export type CaseStudyItem = {
  slug: string;
  title: string;
  client: string;
  year: string;
  tagline: string;
  /** Optional external design link (e.g. Figma) */
  figmaUrl?: string;
  challenge: string;
  solution: string;
  results: string[];
  // Full detail page content
  role?: string;
  duration?: string;
  team?: string;
  tools?: string[];
  overview?: string;
  process?: { title: string; body: string }[];
  images: { src: string; alt: string; caption?: string }[];
  carouselImages?: CarouselImageItem[];
  /** Optional video embed URL (YouTube, Vimeo, etc.) for the Video showcase section */
  videoUrl?: string;
  /** Optional self-hosted feature video (MP4), shown right after the overview */
  featureVideo?: { src: string; poster?: string; caption?: string; label?: string };

  // ---- v3 fields (all optional) ----
  /** Short discipline label shown on cards, e.g. "SaaS Product Design" */
  discipline?: string;
  /** Small chips shown on cards */
  tags?: string[];
  /** Card / hero image; falls back to images[0] */
  thumbnail?: string;
  /** Headline metrics for data-driven case studies */
  metrics?: { value: string; label: string; detail?: string }[];
  /** Where the metrics come from */
  sourceNote?: string;
  /** Element-by-element comparison of two versions */
  comparison?: { element: string; before: string; after: string }[];
  /** Metric table for two versions */
  resultsTable?: { metric: string; before: string; after: string; change: string; highlight?: boolean }[];
  /** Optional label pair for the comparison/results columns */
  versionLabels?: [string, string];
  /** How the result was tested */
  testing?: { summary: string; facts: { label: string; value: string }[]; notes: string[] };
  /** Reasons the change worked */
  insights?: { title: string; body: string }[];
  /** Live page link */
  liveUrl?: string;
  /** Step-by-step funnel from an analytics tool */
  funnel?: {
    summary: string;
    source: string;
    steps: { label: string; users: number }[];
    callouts: { label: string; value: string; detail: string; accent?: boolean }[];
    nextTest: string;
    /** Screenshot of the funnel in the analytics tool */
    screenshot?: { src: string; alt: string; caption: string };
  };
  /** Extra data-table sections, each with its own heading */
  tables?: {
    id: string;
    label: string;
    summary?: string;
    columns: string[];
    /** Columns (by index) that hold numbers and align right */
    numeric?: number[];
    rows: { cells: string[]; highlight?: boolean; muted?: boolean }[];
    notes?: string[];
    source?: string;
  }[];
  /** An observed (not tested) outcome, with its caveats */
  earlySignal?: {
    summary: string;
    cards: { value: string; label: string; detail: string; accent?: boolean }[];
    columns: [string, string, string];
    rows: { name: string; a: string; b: string; highlight?: boolean }[];
    notes: string[];
    source: string;
  };
  /** Hide the big hero image (when the page leads with its own before/after) */
  hideHero?: boolean;
  /** A page redesign shown as before / after */
  redesign?: {
    label: string;
    summary: string;
    before: { src: string; alt: string; caption: string };
    after: { src: string; alt: string; caption: string; tall?: boolean };
    changes: { element: string; before: string; after: string }[];
    belowFold: { title: string; body: string }[];
    /** What the old page showed below the fold, in order */
    beforeBelowFold?: string[];
    note?: string;
  };
};

const allCaseStudies: CaseStudyItem[] = [
  {
    slug: 'edutrack-student-records',
    discipline: 'SaaS Product Design',
    tags: ['SaaS', 'UX/UI', 'React', 'Tailwind'],
    thumbnail: mockupImage,
    title: 'EduTrack — Student Records Management',
    client: 'EduTrack',
    year: '2024',
    tagline: 'Redesigning a high-volume admin workflow for speed, clarity, and focus',
    figmaUrl: 'https://www.figma.com/design/csBhPjIkVmqJgJrBN2RYjW/EduTrack-Pages?node-id=0-1&p=f&t=yQelulaiFUYgd7li-0',
    overview:
      'In EduTrack, school administrators spend most of their day doing one thing: managing student records.\n\nSearching names. Updating information. Checking statuses. Opening profiles. Repeating this flow dozens — sometimes hundreds — of times a day.\n\nThis isn\'t a dashboard or analytics screen.\nIt\'s a **working page** — the operational core of the product.\n\nAnd when a page like this feels cluttered or slow, every task feels heavier than it should.\n\nSo instead of treating it like a visual refresh, I approached it as a **workflow redesign**.',
    challenge:
      'The original experience technically worked, but it felt **dense and tiring**.\n\nHandling large datasets (500–1000+ students) meant constantly scanning cramped rows, navigating crowded filters, and deciding between too many competing actions. Even small tasks required extra attention.\n\nNothing was broken — but nothing felt effortless either.\n\nAnd when the same interaction is repeated all day, small friction quickly turns into fatigue.',
    solution:
      'I focused on making the experience feel **lighter and faster** rather than adding more controls. The redesign clearly separates responsibilities: the table is built for quickly finding students, while the detail view is dedicated to focused editing.\n\nBy splitting browsing from deeper tasks, each screen does one job well, making the interface cleaner to scan, calmer to work in, and easier to navigate. The workflow naturally becomes **Scan → Click → Edit → Back → Continue** — simple, predictable, and low effort.',
    results: [
      'Faster student lookup',
      'Quicker row recognition',
      'Fewer misclicks and decisions',
      'Reduced cognitive load',
      'Smoother navigation between list and detail',
      'Scales comfortably for large datasets',
      'Reusable, component-based implementation for easier future updates',
    ],
    role: 'Product Design • UX/UI • Front-end Development (React + Tailwind)',
    process: [
      {
        title: '1 — Clarify priorities',
        body: 'I identified the most frequent actions and emphasized only those. Everything secondary was grouped, hidden, or removed to reduce noise.',
      },
      {
        title: '2 — Optimize for scanning',
        body: 'Instead of adding information, I improved readability — spacing, hierarchy, and visual cues — so users could recognize patterns instantly without reading every row.',
      },
      {
        title: '3 — Design for focus',
        body: 'I moved complex tasks into a dedicated detail page, creating a distraction-free space where users could edit confidently without losing context.',
      },
      {
        title: 'The experience flow',
        body: 'The new interaction became: **Scan → Click → Edit → Back → Continue**. No friction. No mental reset between screens. Just flow.',
      },
      {
        title: 'Before → After',
        body: 'From cluttered and heavy to clean and intentional.',
      },
      {
        title: 'What I learned',
        body: 'Admin tools don\'t need more features — they need **less friction**. When a screen is used all day, clarity and breathing room matter more than complexity. Small usability improvements compound into meaningful time savings.',
      },
    ],
    images: [
      {
        src: mockupImage,
        alt: 'EduTrack Student Records UI',
        caption: 'Student Records page: clean list view with search, filters, and clear actions.',
      },
      {
        src: beforeImage,
        alt: 'Student Records page — before redesign',
        caption: 'Dense layout, competing actions, crowded filters.',
      },
      {
        src: afterImage,
        alt: 'Student Records page — after redesign',
        caption: 'Clear primary action, simplified filters, scannable rows with strong visual hierarchy.',
      },
    ],
    carouselImages: [
      { id: 1, src: Detail1, alt: 'Detail screen 1' },
      { id: 2, src: Detail2, alt: 'Detail screen 2' },
      { id: 3, src: Detail3, alt: 'Detail screen 3' },
      { id: 4, src: Detail4, alt: 'Detail screen 4' },
      { id: 5, src: Detail5, alt: 'Detail screen 5' },
      { id: 6, src: Detail6, alt: 'Detail screen 6' },
      { id: 7, src: Detail7, alt: 'Detail screen 7' },
      { id: 8, src: Detail8, alt: 'Detail screen 8' },
    ],
  },
  {
    slug: 'datastructar-ar-learning',
    discipline: 'AR Interaction',
    tags: ['AR', 'Unity', 'User testing'],
    thumbnail: dataStructARImage,
    title: 'DataStructAR — Learning Data Structures in Augmented Reality',
    client: 'DataStructAR',
    year: '2024',
    tagline: 'Turning abstract computer science concepts into interactive, 3D experiences',
    overview:
      'Data structures sit at the heart of computer science, yet for many students, they\'re **one of the hardest subjects to truly understand**. Concepts like pointers, node connections, and memory behavior exist in an **invisible space** that students are expected to imagine, often relying on static diagrams and abstract explanations.\n\nBut data structures **aren\'t static** — they move, change, and evolve with every operation.\n\nTeaching something dynamic with flat slides creates a disconnect. Students memorize steps without building intuition.\n\nI wanted to change that.\n\nInstead of asking students to picture data structures in their heads, I asked: What if they could **see them in front of them — and interact with them like real objects**?\n\nThat idea became DataStructAR, an augmented reality learning app that turns abstract logic into something **tangible, spatial, and explorable**.',
    challenge:
      'Traditional teaching methods **weren\'t built for concepts that live in memory**.\n\nWhiteboards and slides can show what a linked list looks like, but they can\'t truly show how nodes connect, how pointers move, or how elements shift during operations. Students are left mentally simulating behaviors that are difficult to visualize, which often leads to confusion and shallow understanding.\n\nThe result is familiar: **memorization instead of mastery**, disengagement instead of curiosity, and hesitation when applying concepts in real code.\n\nDespite these challenges, there are few tools that bridge the gap between theory and hands-on understanding. Learning remains passive when it should be experiential.\n\nThere was a clear opportunity to rethink not just how data structures are taught — **but how they\'re experienced**.',
    solution:
      'I designed **DataStructAR** to transform learning from **observation into interaction**.\n\nUsing augmented reality, the app renders data structures as **live 3D objects** that students can place, manipulate, and experiment with directly in their environment. Instead of watching animations or reading explanations, they perform operations themselves — inserting nodes, deleting elements, pushing stacks, dequeuing queues — while seeing every change happen in real time.\n\nPointers connect. Nodes move. Structures grow and shrink.\n\nWhat was once abstract becomes **physical and intuitive**.\n\nBy combining visualization with hands-on control, DataStructAR helps students build a deeper mental model of how data structures actually behave, turning complex theory into something they can **see, touch, and understand**.',
    results: [
      'Easier understanding of pointers and node connections',
      'Stronger grasp of LIFO/FIFO behaviors',
      'Faster comprehension of linked lists',
      'Higher engagement compared to traditional methods',
      '100% reported the app was easy to use',
      '100% would recommend it to peers',
      'Students described it as "engaging," "intuitive," and "a game-changer for visual learners"',
    ],
    role: 'Product Design • UX/UI • AR Interaction Design • Unity Development • Vuforia SDK • Testing & Research',
    process: [
      {
        title: '1 — Make abstract concepts visible',
        body: 'I translated core data structures into 3D AR models: **Arrays**, **Linked Lists**, **Stacks**, **Queues**. Students can see nodes, links, and memory relationships spatially, making invisible logic tangible. Seeing pointers connect in space turns an abstract concept into something intuitive.',
      },
      {
        title: '2 — Design for interaction, not demonstration',
        body: 'Instead of passive animations, I built real-time manipulation. Students can: insert and delete elements, push and pop stacks, enqueue and dequeue queues, trigger operations step-by-step. Every action updates instantly in AR. This transforms learning from "watching slides" to hands-on exploration.',
      },
      {
        title: '3 — Validate with real users',
        body: 'To ensure it actually improved learning, I tested the app with students through: functional testing, performance testing, user testing sessions. I gathered usability feedback and measured how well the tool supported understanding, engagement, and ease of use. This helped refine both the interface and learning flow.',
      },
      {
        title: 'Experience',
        body: 'The interaction feels simple: **Scan → Place → Interact → Experiment → Learn**. Students point their device, place the structure in their space, and immediately start manipulating it. No heavy setup. No complicated controls. Just direct, playful exploration.',
      },
      {
        title: 'Before → After',
        body: 'From static slides and imagination to interactive, spatial learning. From memorizing steps to understanding behavior.',
      },
      {
        title: 'What I learned',
        body: 'Abstract topics become dramatically easier when learners can see and manipulate them. AR isn\'t just a novelty — it\'s powerful when it: visualizes the invisible, encourages interaction, supports active learning. This project taught me that the best educational tools don\'t just explain concepts. They make concepts **experiential**.',
      },
    ],
    images: [
      {
        src: dataStructARImage,
        alt: 'DataStructAR — Learning Data Structures in AR',
        caption: 'Data structures as interactive 3D objects in augmented reality.',
      },
      {
        src: ar1,
        alt: 'DataStructAR app experience',
        caption: 'Seeing and manipulating data structures in 3D space.',
      },
      {
        src: ar2,
        alt: 'AR data structure visualization',
        caption: 'Real-time interaction with nodes and links.',
      },
    ],
    carouselImages: [
      { id: 1, src: ar3, alt: 'DataStructAR screen 3' },
      { id: 2, src: ar4, alt: 'DataStructAR screen 4' },
      { id: 3, src: ar5, alt: 'DataStructAR screen 5' },
    ],
    videoUrl: 'https://www.youtube.com/embed/GwXIXIdi_8E',
  },
  {
    slug: 'certifi-brand-identity',
    discipline: 'Brand Identity',
    tags: ['Branding', 'Visual system'],
    thumbnail: certifiThumbnail,
    title: 'CertiFi — Brand Identity Design',
    client: 'CertiFi',
    year: '2024',
    tagline: 'A clear, credible visual system for accounting and finance professionals',
    figmaUrl: 'https://www.figma.com/design/3Ba77oCyzxxPpUuWbwCqo0/CertiFi?t=z3XSjIpSKtJjteFe-0',
    overview:
      'CertiFi is a certification platform for accounting and finance professionals, built around **structure, progress, and trust**. However, its original branding did not reflect those qualities. The visuals felt inconsistent and generic, which made the product easy to overlook and difficult to remember.\n\nI approached the project not as a visual refresh, but as a **foundational identity redesign** focused on creating a brand that feels professional, modern, and immediately trustworthy.',
    challenge:
      'The brand needed to balance **authority with approachability**. It had to feel credible enough for professionals while remaining welcoming to students and early-career users. At the same time, the lack of a cohesive system across colors, typography, and layouts made applications look disconnected and weakened recognition.\n\nThe challenge was to design a **unified identity** that communicates clarity and reliability while scaling consistently across digital and print.',
    solution:
      'I created a **streamlined visual identity system** built around simplicity and consistency. A focused color palette, modern typography, and a structured graphic pattern work together to establish hierarchy, readability, and recognition.\n\nInstead of adding decorative elements, I **removed visual noise** and strengthened the fundamentals. The result is a brand that feels clean, confident, and dependable — qualities that align naturally with the finance and education space.',
    results: [
      'Improved brand recognition',
      'Strengthened credibility',
      'Faster, more scalable design work',
      'Consistent presence across every touchpoint',
      'CertiFi now presents itself with the same clarity and confidence it promises to users',
    ],
    role: 'Brand Identity • Visual Design • Art Direction',
    process: [
      {
        title: '1 — Define a disciplined foundation',
        body: 'I established a **tight color palette** anchored by green to signal growth and progress, supported by neutral tones for clarity and contrast.',
      },
      {
        title: '2 — Prioritize readability',
        body: 'Using **Poppins and Inter**, I built a clear typographic hierarchy that keeps content legible and professional across all formats.',
      },
      {
        title: '3 — Add a distinctive system',
        body: 'I designed the **CertiFi Grid Pattern** to give the brand a recognizable visual signature that scales across backgrounds, layouts, and marketing materials.',
      },
      {
        title: 'Applications',
        body: 'The identity extends across **stationery, social media, and marketing assets**, ensuring every touchpoint feels consistent and unmistakably CertiFi.',
      },
      {
        title: 'What I learned',
        body: 'Strong branding is not about adding more elements but about **making fewer, better decisions**. A clear system builds trust faster than decoration ever could.',
      },
    ],
    images: [
      {
        src: certifiThumbnail,
        alt: 'CertiFi brand identity overview',
        caption: 'CertiFi visual identity — clean, credible, and consistent.',
      },
      { src: CF1, alt: 'CertiFi brand application 1' },
      { src: CF2, alt: 'CertiFi brand application 2' },
      { src: CF3, alt: 'CertiFi brand application 3' },
      { src: CF4, alt: 'CertiFi brand application 4' },
      { src: CF5, alt: 'CertiFi brand application 5' },
      { src: CF6, alt: 'CertiFi brand application 6' },
      { src: CF7, alt: 'CertiFi brand application 7' },
      { src: CF8, alt: 'CertiFi brand application 8' },
      { src: CF9, alt: 'CertiFi brand application 9' },
    ],
  },
  {
    slug: 'hike-barefoot-cro',
    title: 'HIKE Barefoot — A Sharper Lead, +21% Revenue per Visitor',
    client: 'HIKE Footwear',
    year: '2026',
    discipline: 'Ecommerce · CRO',
    tags: ['CRO', 'A/B test', 'Replo', 'Shopify'],
    thumbnail: hikeV2Image,
    tagline:
      'Iterating the above-the-fold of an advertorial listicle for HF Stride barefoot shoes. The page went on to drive $219K in attributed revenue.',
    liveUrl: 'https://try.hike-barefoot.com/lst-p07-s2b',
    role: 'Design & development • CRO',
    tools: ['Replo', 'Shopify', 'Intelligems'],
    metrics: [
      { value: '+21%', label: 'Conversion rate', detail: '1.15% → 1.39%' },
      { value: '+21%', label: 'Revenue per session', detail: '$1.06 → $1.28' },
      { value: '$219K', label: 'Attributed revenue', detail: 'Both versions, all time' },
      { value: '2,383', label: 'Orders', detail: 'From 181.7K sessions' },
    ],
    sourceNote:
      'Source: Replo Analytics for try.hike-barefoot.com, all time, fractional attribution. Pulled 27 Nov 2026.',
    overview:
      'HIKE sells barefoot shoes to older adults. Paid traffic lands on an advertorial listicle: a first-person story ("10 signs I wish someone had explained to me sooner") that connects foot collapse to posture, then hands off to HF Stride at $69.95.\n\nFor a page like this, **the first screen decides everything**. Readers who don\'t recognize themselves in the headline never reach the offer.\n\nThis listicle (P07) became the winner of [the HIKE listicle program](/case-study/hike-listicle-program) I designed and developed.',
    challenge:
      'V1 converted at **1.15%**. Its lead asked readers to accept two ideas at once — a rounded back *and* a changing face — and its subhead promised education ("the connection nobody had ever explained"), not a decision.\n\nThe body copy was doing its job. **The opening wasn\'t catching the right reader.**',
    solution:
      'I changed **only the opening**. The 10 signs, offer, price and checkout stayed identical, so the difference comes from the lead.',
    versionLabels: ['V1', 'V2'],
    comparison: [
      { element: 'Headline', before: '"I Thought My Rounded Back and Changing Face Were Just Aging."', after: '"I Thought My Rounded Back Was Just Part of Aging." — one pain point' },
      { element: 'Subhead', before: '"Let me show you the connection nobody had ever explained to me."', after: '"Before you spend money on another pair of walking shoes…" — speaks to shoppers' },
      { element: 'Hero visual', before: 'None above the story', after: 'Posture comparison, honestly labelled "Not a customer result"' },
      { element: 'Microcopy', before: '"Foot Collapse" · "Discover why softness isn\'t the whole story"', after: '"What inward foot movement looks like" · "Look beyond cushioning"' },
      { element: 'Page title', before: '"Can Your Shoes Affect Posture as You Age?"', after: '"Get Your Posture Back Again!" — outcome, not question' },
    ],
    resultsTable: [
      { metric: 'Sessions', before: '58,628', after: '123,111', change: '2.1× traffic' },
      { metric: 'Orders', before: '674', after: '1,709', change: '—' },
      { metric: 'Conversion rate', before: '1.15%', after: '1.39%', change: '+20.7%', highlight: true },
      { metric: 'Revenue per session', before: '$1.06', after: '$1.28', change: '+21.1%', highlight: true },
      { metric: 'Average order value', before: '$91.85', after: '$92.14', change: '+0.3%' },
      { metric: 'Revenue', before: '$61,912', after: '$157,430', change: '—' },
    ],
    results: [
      'AOV stayed flat, so the gain came from **more readers buying**, not bigger baskets.',
      'At V2\'s traffic, the lift is worth roughly **$27K in extra revenue** compared with V1\'s rate (estimate: revenue-per-session difference × V2 sessions).',
    ],
    insights: [
      { title: 'One pain point', body: 'A rounded back is something readers already see in the mirror. Dropping the face claim made the hook easier to believe.' },
      { title: 'Buying intent, early', body: '"Before you spend money on another pair…" filters for people already shopping for shoes.' },
      { title: 'Show, honestly', body: 'A posture visual made the idea instant. The "Not a customer result" label kept trust intact.' },
    ],
    testing: {
      summary:
        'V1 and V2 ran as a **redirect split test in Intelligems**: visitors to the V1 URL were randomly assigned and either stayed or were sent to V2. Same ads, same audience, same time window — so the lift belongs to the page, not to traffic.',
      facts: [
        { label: 'Method', value: 'Randomized redirect test' },
        { label: 'Sample', value: '181.7K sessions' },
        { label: 'Confidence', value: '>99.9% (p ≈ 0.00003)' },
        { label: 'Outcome', value: 'V2 shipped to 100% of traffic' },
      ],
      notes: [
        'Every visitor to the V1 URL is now routed to V2, which is why V2 carries 2.1× the sessions.',
        'Confidence is my own two-proportion z-test on the Replo numbers (z = 4.17). The 95% interval puts the true conversion lift between +11% and +30%.',
        'Because V2\'s sessions include traffic after it went to 100%, treat this as a strong signal rather than the official test readout.',
        'Figures come from Replo Analytics with fractional attribution (each page\'s share of a sale, not last-click).',
      ],
    },
    funnel: {
      summary:
        'The split test measured the posture lead. To see where the rest of the sale is won or lost, I followed the **current P07 listicle** — the same HF Stride series, now running on the main store at /pages/lst-p07 with a different angle ("6 Pairs. $600 Wasted.") — all the way to purchase. **The listicle does its job: about 1 in 3 readers click through to the product.** The biggest leak comes after it, on the product page.',
      source: 'Source: Heatmap.com funnel "Stride_LST-P07" (step 1: /pages/lst-p07 on the main store, not the try.hike-barefoot.com posture page), last 30 days (to 3 Dec 2026), unique users, all devices.',
      screenshot: {
        src: hikeFunnelImage,
        alt: 'Heatmap.com funnel Stride_LST-P07, last 30 days: 43,534 users at step 1, 14,023 (32.21%) at step 2, 2,096 added to cart, 2,079 reached checkout, 778 purchased (1.79%). Devices: 1.4K desktop, 4.9K tablet, 37.2K mobile.',
        caption: 'The funnel in Heatmap.com, as captured on 3 Dec 2026. Click to open full size.',
      },
      steps: [
        { label: 'P07 listicle', users: 43534 },
        { label: 'Product page', users: 14023 },
        { label: 'Add to cart', users: 2096 },
        { label: 'Checkout', users: 2079 },
        { label: 'Purchase', users: 778 },
      ],
      callouts: [
        { label: 'Listicle → product', value: '32.2%', detail: '14,023 of 43,534 readers clicked through', accent: true },
        { label: 'Biggest leak', value: '85.1%', detail: 'of product-page visitors left without adding to cart' },
        { label: 'Reader → buyer', value: '1.79%', detail: '778 purchases from 43,534 readers' },
        { label: 'On mobile', value: '85%', detail: '37.2K of 43.5K users' },
      ],
      nextTest:
        'The listicle wasn\'t where the sale was lost — **the product page was**. So that\'s the page I rebuilt next: [see the product page redesign](/case-study/hike-product-page-redesign).',
    },
    process: [
      {
        title: 'What I learned',
        body: 'On long-form pages, **the first screen is the whole test**. I didn\'t redesign the page — I narrowed the promise, spoke to the reader\'s buying moment, and showed the idea instead of explaining it. Then I let a split test decide instead of opinion.',
      },
    ],
    images: [
      {
        src: hikeV2Image,
        alt: 'V2 above the fold: headline "I Thought My Rounded Back Was Just Part of Aging. Then I Looked at My Shoes.", a buying-intent subhead, and a posture comparison image',
        caption: 'V2 · /lst-p07-s2b · 1.39% conversion. Live page, captured 27 Nov 2026.',
      },
    ],
  },
  {
    slug: 'hike-listicle-program',
    title: 'Listicle Program',
    client: 'HIKE Footwear',
    year: '2026',
    discipline: 'Ecommerce · Advertorials',
    tags: ['CRO', 'Listicles', 'Shopify', 'Heatmap'],
    thumbnail: hikeFunnelImage,
    hideHero: true,
    role: 'Design & development • CRO',
    tools: ['Replo', 'Shopify', 'Heatmap.com'],
    solution: '',
    tagline:
      'Designing and developing a series of advertorial listicles for HIKE, reading which angle lands, and backing the winner. One listicle now brings in 77% of the program\'s revenue.',
    metrics: [
      { value: '77%', label: 'Listicle revenue from P07', detail: '$72.7K of ~$94K, last 30 days' },
      { value: '32%', label: 'P07 click-through', detail: 'vs 3–12% for the other listicles' },
      { value: '813', label: 'P07 purchases', detail: '80% of all listicle purchases' },
      { value: '8', label: 'Listicles live', detail: 'P07, P10, P24, P27, P29, P30, P31, P33' },
    ],
    sourceNote:
      'Source: Heatmap.com page stats and custom funnels, last 30 days (3 Nov – 2 Dec 2026), main store /pages/lst-*.',
    overview:
      'HIKE sends paid traffic to advertorial listicles: first-person stories that build the case for a shoe before handing off to its product page. I designed and developed every one of them, each one a different product or angle: HF Stride (P07), Baresandals (P10), Reed (P29), Range (P30), Valenza (P31) and more.',
    challenge:
      'You can\'t know which story will land before real traffic sees it. **The job isn\'t to write one perfect page — it\'s to ship several, read the data fast, and put the budget behind the one that works.** Then keep improving the winner.',
    tables: [
      {
        id: 'program',
        label: 'The program',
        summary:
          'Eight listicles were live in the last 30 days. One of them, P07, carries the program: two-thirds of the traffic, three-quarters of the revenue.',
        columns: ['Listicle', 'Sessions', 'Revenue', 'Purchases', 'Conversion', 'Scroll depth'],
        numeric: [1, 2, 3, 4, 5],
        rows: [
          { cells: ['P07 · HF Stride', '43,534', '$72,749', '813', '1.87%', '44%'], highlight: true },
          { cells: ['P24', '10,570', '$13,412', '118', '1.12%', '45%'] },
          { cells: ['P33', '7,074', '$1,965', '20', '0.28%', '46%'] },
          { cells: ['P31 · Valenza', '1,143', '$0', '0', '0.00%', '32%'], muted: true },
          { cells: ['P27', '997', '$3,198', '31', '3.11%', '56%'] },
          { cells: ['P10 · Baresandals', '863', '$2,686', '29', '3.36%', '53%'] },
          { cells: ['P30 · Range', '858', '$0', '0', '0.00%', '28%'], muted: true },
          { cells: ['P29 · Reed', '63', '$0', '0', '0.00%', '31%'], muted: true },
        ],
        notes: [
          'P27 and P10 convert higher (3.1–3.4%), but on under 1,000 sessions each. P07 holds 1.87% at 43,000 sessions, which is the harder thing to do.',
          '**Scroll depth didn\'t predict sales.** P27 and P10 kept readers scrolling furthest (53–56%), P07 sat at 44%, yet P07 made 20× their revenue. Click-through and revenue per session are the numbers to watch.',
        ],
        source: 'Source: Heatmap.com page stats, last 30 days (3 Nov – 2 Dec 2026). Revenue and purchases use Heatmap\'s attribution.',
      },
      {
        id: 'clickthrough',
        label: 'Click-through to the product',
        summary:
          'The clearest split is the first step: how many readers a listicle sends on to the product page. **P07 sends 32% — three to ten times the others.**',
        columns: ['Listicle', 'Readers', 'Clicked to product', 'Click-through', 'Purchases'],
        numeric: [1, 2, 3, 4],
        rows: [
          { cells: ['P07 · HF Stride', '43,534', '14,023', '32.2%', '778'], highlight: true },
          { cells: ['P30 · Range', '858', '103', '12.0%', '0'] },
          { cells: ['P31 · Valenza', '1,143', '110', '9.6%', '0'] },
          { cells: ['P10 · Baresandals', '863', '43', '5.0%', '2'] },
          { cells: ['P29 · Reed', '63', '2', '3.2%', '0'] },
        ],
        notes: ['Purchases here are funnel completions (unique users), so they differ slightly from the page stats above.'],
        source: 'Source: Heatmap.com custom funnels (Stride_LST-P07, Range_LST-P30, Valenza_LST-P31, Baresandals I, Reed_LST-P29), last 30 days, unique users.',
      },
    ],
    process: [
      {
        title: 'Iterating the winner',
        body: 'Once P07 proved itself, I kept testing its opening. The posture lead won a split test with **+21% conversion** ([see the case study](/case-study/hike-barefoot-cro)). The current version leads with a cost story — "6 Pairs. $600 Wasted. Then I Found These." — and two new variants (P07-a, P07-b) have just started.',
      },
      {
        title: 'What I learned',
        body: 'Most listicles won\'t win, and that\'s the point of shipping several. **Judge them on click-through and revenue per session, not on how far people scroll.** When one clearly wins, stop spreading effort and keep sharpening that one — then fix whatever sits after it in the funnel.',
      },
    ],
    results: [],
    images: [],
  },
  {
    slug: 'hike-product-page-redesign',
    title: 'Product Page Redesign',
    client: 'HIKE Footwear',
    year: '2026',
    discipline: 'Ecommerce · Product page',
    tags: ['Product page', 'Ecommerce', 'Shopify'],
    thumbnail: hikePdpAfter,
    hideHero: true,
    role: 'Design & development',
    tagline:
      'Rebuilding the product page template where most of the funnel was lost: easier to choose, a reason to buy more than one, and every doubt answered before it costs the sale.',
    overview:
      'This picks up where the [HIKE listicle case study](/case-study/hike-barefoot-cro) left off. The listicle was doing its job: **about 1 in 3 readers clicked through to the product.** But the funnel showed the sale was being lost one step later.',
    challenge:
      'Of **14,023** shoppers who reached the product page in the last 30 days, **85.1% left without adding to cart.** 85% of them were on a phone.\n\nThe old template asked a lot of them: pick colour and size from dropdowns, decide on a single discounted price, and trust a star count and four checkmarks. Below that, the page talked about the store and other products — a best-sellers carousel, a generic brand block, one review, a promo for a different shoe — instead of answering questions about **this** one.',
    solution: '',
    redesign: {
      label: 'The redesign',
      summary:
        'I designed and developed a new product page template. The goal: make choosing a pair effortless, give a reason to buy more than one, and answer every doubt before it becomes a reason to leave.',
      before: {
        src: hikePdpBefore,
        alt: 'Before: HIKE Ridge Plus product page with product name as the headline, star rating, four checkmark benefits, a 49% discount price, colour and size dropdowns, and an Add to cart button',
        caption: 'Before — the previous template (shown on HIKE Ridge Plus), above the fold.',
      },
      after: {
        src: hikePdpAfter,
        alt: 'After: Iconic EVO product page with a benefit-led headline, colour swatches, size buttons, bundle offer cards, cross-sell products, then sections for the product story, upgrades, a comparison table, clinical insight, a 4-week before and after, testimonials and FAQs',
        caption: 'After — the live Iconic EVO page, full length, captured 3 Dec 2026. Scroll inside the frame.',
        tall: true,
      },
      changes: [
        { element: 'Headline', before: 'Product name only ("HIKE Ridge Plus")', after: 'Name + benefit ("Finally, Shoes That Are Kind To Your Feet")' },
        { element: 'Choosing a pair', before: 'Colour and size in dropdowns', after: 'Visible colour swatches and one-tap size buttons' },
        { element: 'Offer', before: 'Single price with a 49% discount', after: 'Bundle cards: 1 pair vs Buy 2, Get 1 Free, plus "Add another pair"' },
        { element: 'Basket size', before: 'Nothing after Add to cart', after: '"Pairs well with" cross-sell cards under the button' },
        { element: 'Proof', before: 'Star count, four checkmarks, "1.450.000+ others"', after: 'Reviews in the gallery, then a full proof stack below the fold' },
      ],
      beforeBelowFold: [
        'A "Holiday Best-Sellers" carousel of other shoes',
        'A generic brand block ("Experience ultimate foot comfort")',
        'Store ratings and "1,450,000+ people" social proof',
        'One customer review',
        'A "Do you have any questions?" email link',
        'A promo for a different product (HF Stride)',
      ],
      belowFold: [
        { title: 'Why it\'s back', body: 'A 2023–2026 timeline and a founder note turn a re-release into a story.' },
        { title: 'Six upgrades', body: 'What changed from the original, in six scannable tiles.' },
        { title: 'Comparison table', body: 'Iconic EVO vs regular barefoot shoes, row by row.' },
        { title: 'Clinical insight', body: 'A podiatrist\'s perspective for buyers worried about foot pain.' },
        { title: '4 weeks in', body: 'A before / after slider showing what a month of wear does.' },
        { title: 'Reasons + FAQs', body: 'Five reasons people switch, with testimonials, then the last objections: sizing, waterproofing, foot pain.' },
      ],
    },
    earlySignal: {
      summary:
        'Iconic EVO launched on the new page in October 2026, so there\'s no "before" for the same product. Instead I compared it with the store\'s other shoe pages in the same month. **Shoppers on the Iconic EVO page buy more pairs per order than on any other shoe page** — what the bundle cards were built to do. Revenue per order stayed in line with the store\'s best sellers, because the bundle discount offsets the extra pairs.',
      cards: [
        { value: '1.65', label: 'Pairs per order', detail: 'Iconic EVO, first full month (Nov 2026)', accent: true },
        { value: '1.15–1.42', label: 'Other shoe pages', detail: 'Same month, main listings' },
        { value: '1.96', label: 'Launch month', detail: 'Iconic EVO, Oct 2026' },
        { value: '$92.78', label: 'Sales per order', detail: 'In line with HF Flow ($93.18) and HF Stride ($96.09)' },
      ],
      columns: ['Product page', 'Pairs per order', 'Sales per order'],
      rows: [
        { name: 'Iconic EVO', a: '1.65', b: '$92.78', highlight: true },
        { name: 'HF Stride – Finally…', a: '1.42', b: '$96.09' },
        { name: 'HF Flow – Finally…', a: '1.34', b: '$93.18' },
        { name: 'Iconic Velcro', a: '1.32', b: '$76.46' },
        { name: 'HF Stride Hands-Free', a: '1.23', b: '$77.85' },
        { name: 'Rootsie, Cozely, Kasdava Pro', a: '1.15–1.21', b: '$81.73–$106.95' },
      ],
      notes: [
        'An observation, not a split test: products differ in price and offers, and October was a launch month with extra promotion.',
        'Main product listings only; the separate BOGO listings are left out.',
        'Pairs per order = net items sold ÷ orders containing that product.',
      ],
      source: 'Source: Shopify Analytics, sales by product, 1–30 Nov 2026 (launch month: Oct 2026).',
    },
    insights: [
      { title: 'Fewer taps to a pair', body: 'Swatches and size buttons show every option at once. No dropdowns to open, which matters most on a phone.' },
      { title: 'A reason to buy two', body: 'Bundle cards and "Pairs well with" turn one decision into a bigger basket without a second visit.' },
      { title: 'Doubts, answered in order', body: 'Story, upgrades, comparison, clinical view, proof, then FAQs: each section removes the next reason to leave.' },
    ],
    process: [
      {
        title: 'What I learned',
        body: 'A funnel tells you **where** to work, not what to build. The listicle data pointed here; the redesign came from asking what a hesitant, mostly-mobile shopper still needed to know at the moment they were deciding.',
      },
    ],
    results: [],
    images: [],
  },
  {
    slug: 'email-marketing',
    title: 'Email Marketing',
    client: 'HIKE Footwear + brands',
    year: '2023–2026',
    discipline: 'Email · Klaviyo',
    tags: ['Klaviyo', 'Mailchimp', 'Email design', 'Figma'],
    thumbnail: emailValenza,
    hideHero: true,
    role: 'Email design & build',
    tools: ['Figma', 'Klaviyo', 'Mailchimp'],
    solution: '',
    tagline:
      'Designing and building HIKE\'s Klaviyo campaigns: customer stories, product launches and a 36-email Black Friday run that brought in $1.74M in 29 days.',
    featureVideo: {
      src: bfcmVideo,
      poster: bfcmPoster,
      label: 'BFCM 2026 in 30 seconds',
      caption: 'Feature reel of the BFCM 2026 campaign: 36 emails, Nov 1–29, 2026. Stats are Klaviyo placed-order revenue.',
    },
    metrics: [
      { value: '$1.74M', label: 'BFCM 2026 revenue', detail: '36 emails, Nov 1–29, 2026' },
      { value: '60%', label: 'Median BFCM open rate', detail: '~1.07M recipients per send' },
      { value: '$172K', label: 'Best single email', detail: 'Valenza product launch, Jun 2026' },
      { value: '$626K', label: 'All-time top 9', detail: 'Spotlights + launches, 2023–2026' },
    ],
    sourceNote:
      'Source: Klaviyo placed-order revenue (Shopify), as recorded in my Figma email file: the "BFCM · 2026" boards (campaigns sent Nov 1–29, 2026, pulled Nov 30, 2026; Cyber Monday not included) and the "Top Performers" boards (Nov 2023 – Aug 2026).',
    overview:
      'HIKE sells barefoot shoes to an older audience, many of them living with foot pain. Email is where that relationship is built. I design every campaign in Figma and build it in Klaviyo — and I design and build emails in Klaviyo and Mailchimp for other clients too, including Kachava, Beardo, Space Cannon and Canine Cravers.\n\nTwo formats became the backbone of the program, **customer spotlights** and **product launches**, and both came together in the biggest push of the year: **BFCM 2026**, 36 emails in 29 days.',
    challenge:
      'Inboxes are crowded, and this audience has tried everything — that\'s why they\'re reading about barefoot shoes in the first place. **Discounts alone don\'t earn the open.** Each email had to feel worth reading, prove it with a real person, and still make buying the obvious next step.',
    tables: [
      {
        id: 'bfcm',
        label: 'BFCM 2026',
        summary:
          'A month-long Black Friday / Cyber Monday run: early access, product launches, flash deals, customer stories and the Black Friday weekend itself. **36 emails sent Nov 1–29 earned $1.74M**, each to about 1.07M people, with a median open rate of 60%. Fifteen of them made $50K or more on their own. These are the top five.',
        columns: ['Email', 'Sent', 'Open rate', 'Click rate', 'Revenue'],
        numeric: [2, 3, 4],
        rows: [
          { cells: ['Winter Boots Designed for You · BOGO', 'Nov 8', '62.25%', '1.09%', '$90.5K'], highlight: true },
          { cells: ['Buy 1 Get 1 FREE · Exclusive Fall Edition', 'Nov 2', '59.95%', '0.95%', '$89.1K'] },
          { cells: ['Early Access Launch · 30% Back', 'Nov 5', '59.96%', '0.75%', '$87.9K'] },
          { cells: ['BF Flash Deal #1 · 4 Winter Boots $48', 'Nov 18', '58.36%', '0.71%', '$86.6K'] },
          { cells: ['ICONIC Velcro · Launch Day', 'Nov 1', '66.35%', '1.07%', '$84.1K'] },
        ],
        notes: [
          'The run opened with a product launch (ICONIC Velcro, 66.35% open, the highest of the month) and an early BOGO, so the biggest earners landed before Black Friday week, not on it.',
          'Story emails held their own between offers: "He Walks the Dog Again" (65.79% open, $54.5K) and a heel-spur customer spotlight ($53.3K).',
        ],
      },
      {
        id: 'spotlights',
        label: 'Customer spotlights',
        summary:
          'One real customer per email: their condition in the subject line, their story in the body, then the shoes they wear. Six spotlights are among HIKE\'s all-time top earners, **together about $241K**, with open rates up to 63%.',
        columns: ['Email', 'Sent', 'Open rate', 'Click rate', 'Revenue'],
        numeric: [2, 3, 4],
        rows: [
          { cells: ['Neuropathy · Barbara R.', 'Jul 2026', '53.58%', '0.66%', '$45.4K'], highlight: true },
          { cells: ['Flat feet · Kathleen M.', 'Jan 2026', '58.73%', '0.48%', '$42.6K'] },
          { cells: ['2024 Recap (graphic email)', 'Jan 2025', '34.93%', '0.35%', '$38.8K'] },
          { cells: ['Hammer toes · Alice D.', 'Jun 2026', '63.36%', '0.74%', '$38.5K'] },
          { cells: ['Over-pronation · Joyce H.', 'Jul 2026', '53.34%', '0.57%', '$38.3K'] },
          { cells: ['Neuropathy · James R.', 'Mar 2026', '60.96%', '0.74%', '$37.3K'] },
        ],
        notes: [
          'Subject lines name the person and the problem: "Kathleen has FLAT FEET. Now she walks pain-free." · "77 years old. Walking steadier."',
        ],
      },
      {
        id: 'launches',
        label: 'Product launches',
        summary:
          'Launch days pair something new with a reason to act now. The Valenza launch — HIKE\'s first dress shoe — is **the single highest-earning email at $172K**, with a 2.76% click rate.',
        columns: ['Email', 'Sent', 'Open rate', 'Click rate', 'Revenue'],
        numeric: [2, 3, 4],
        rows: [
          { cells: ['Valenza · Product Launch', 'Jun 2026', '61.85%', '2.76%', '$172.0K'], highlight: true },
          { cells: ['Lorax Signature Launch Day · Buy 2 Get 1', 'Apr 2025', '42.75%', '0.94%', '$111.7K'] },
          { cells: ['Senior Celebration Sale · Launch Day', 'Aug 2026', '41.92%', '0.85%', '$101.6K'] },
        ],
        notes: [
          'Valenza subject line: "Our First-Ever DRESS Shoe Is Here — Get a 2nd Pair FREE".',
        ],
      },
    ],
    insights: [
      { title: 'Front-load the season', body: 'For BFCM 2026 the strongest offers and a new product went out in the first week of November. Four of the top five emails were sent before Nov 9, while inboxes were still quiet.' },
      { title: 'Lead with a person', body: 'A named customer and a named condition in the subject line. Readers with the same problem open it — 53–63% of them for the spotlights.' },
      { title: 'Make the launch the offer', body: 'Valenza paired "first-ever" with a free second pair. Novelty plus a reason to act now drove a 2.76% click rate, 3–8× the other top campaigns.' },
      { title: 'Build a system, not one-offs', body: 'Shared sections — review cards, "Others vs HIKE", product picks, trust footer — so each campaign is assembled fast and stays on-brand.' },
    ],
    process: [
      {
        title: 'What I learned',
        body: 'For an audience that has tried everything, **proof beats promotion**. The emails that earned the most either let a real customer do the talking or gave people something genuinely new — and the design\'s job was to make that story easy to read on a phone.',
      },
    ],
    results: [],
    images: [
      { src: emailValenza, alt: 'HIKE Valenza product launch email', caption: 'HIKE · Valenza product launch — $172K' },
      { src: emailSenior, alt: 'HIKE Senior Celebration Sale launch day email', caption: 'HIKE · Senior Celebration Sale — $101.6K' },
      { src: emailKathleen, alt: 'HIKE customer spotlight email featuring Kathleen M.', caption: 'HIKE · Customer spotlight, Kathleen M. — $42.6K' },
      { src: emailRecap, alt: 'HIKE 2024 Wrapped Up recap email', caption: 'HIKE · 2024 Recap — $38.8K' },
      { src: emailJoyce, alt: 'HIKE customer spotlight email featuring Joyce H.', caption: 'HIKE · Customer spotlight, Joyce H. — $38.3K' },
      { src: emailJames, alt: 'HIKE customer spotlight email featuring James R.', caption: 'HIKE · Customer spotlight, James R. — $37.3K' },
      { src: emailCanine, alt: 'Canine Cravers Prime Day Buy 1 Get 1 Free email', caption: 'Canine Cravers · Prime Day BOGO (client)' },
      { src: emailKachava, alt: 'Kachava whole-body nutrition email', caption: 'Kachava · Product email (client)' },
      { src: emailBeardo, alt: 'Beardo fragrance email', caption: 'Beardo · Product email (client)' },
      { src: emailStarbucks, alt: 'Starbucks Caffè Mocha instant latte email, a design concept', caption: 'Starbucks · New flavor email (concept)' },
      { src: emailSpaceCannon, alt: 'Space Cannon product email', caption: 'Space Cannon · Product email (client)' },
    ],
  },
];

/** Display order, used for numbering everywhere (homepage rows, case study pages, "next" links). */
const ORDER = [
  'hike-barefoot-cro',
  'hike-listicle-program',
  'hike-product-page-redesign',
  'email-marketing',
  'edutrack-student-records',
  'datastructar-ar-learning',
  'certifi-brand-identity',
];
const rank = (slug: string) => (ORDER.indexOf(slug) === -1 ? ORDER.length : ORDER.indexOf(slug));
export const caseStudiesData: CaseStudyItem[] = [...allCaseStudies].sort((a, b) => rank(a.slug) - rank(b.slug));

export function getCaseStudyBySlug(slug: string): CaseStudyItem | undefined {
  return caseStudiesData.find((c) => c.slug === slug);
}
