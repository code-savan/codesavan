export const site = {
  url: 'https://www.codesavan.com',
  name: 'Oseji Marvellous',
  handle: 'Codesavan',
  role: 'Full stack engineer',
  email: 'iamcodesavan@gmail.com',
  phone: '+234 903 555 0895',
  phoneHref: 'tel:+2349035550895',
  whatsapp: '+234 904 614 3330',
  whatsappHref:
    'https://wa.me/2349046143330?text=' +
    encodeURIComponent("Hi Codesavan, I saw your website and I'd like to talk about a project."),
  /** Opens the visitor's mail app with a short brief already laid out. */
  mailHref:
    'mailto:iamcodesavan@gmail.com?subject=' +
    encodeURIComponent('A project for Codesavan') +
    '&body=' +
    encodeURIComponent("Hi Codesavan,\n\nWhat I'm building:\n\nWhere I'm stuck:\n\nTimeline:\n\nBudget:\n\n"),
  github: 'https://github.com/code-savan',
  linkedin: 'https://www.linkedin.com/in/codesavan007',
  x: 'https://x.com/SavanCode51522',
  description:
    'Oseji Marvellous (Codesavan) is a full stack engineer who designs and builds web apps, mobile apps and Mac software. Open to remote roles, contracts and collaborations.',
};

export type Status = 'live' | 'building' | 'open-source' | 'demo';

export const statusLabel: Record<Status, string> = {
  live: 'Live',
  building: 'In development',
  'open-source': 'Open source',
  demo: 'Live demo',
};

export type Project = {
  slug: string;
  name: string;
  kind: string;
  year: string;
  status: Status;
  summary: string;
  detail: string;
  stack: string[];
  image: string;
  /** A full-length screenshot that scrolls inside the frame on hover. */
  long?: boolean;
  video?: string;
  links: { label: string; href: string }[];
  /** Card ground and accent, taken from the project's own brand. */
  tone?: string;
  accent?: string;
};

export const veylit: Project = {
  slug: 'veylit',
  name: 'Veylit',
  kind: 'Mac app',
  year: '2026',
  status: 'open-source',
  summary: 'A Dynamic Island for the Mac.',
  detail:
    'Veylit turns the notch into a live strip for music, focus, files and your day. I wrote it in Swift, implemented Microsoft’s Nearby Sharing protocol so a Mac can send files straight to Windows PCs, and ship it with signed auto-updates and a Homebrew cask. It idles at about 0% CPU.',
  stack: ['Swift', 'SwiftUI', 'AppKit', 'Ed25519 updates', 'Homebrew'],
  image: '/work/veylit.webp',
  video: '/work/veylit.mp4',
  links: [
    { label: 'Visit tryveylit.com', href: 'https://www.tryveylit.com' },
    { label: 'Source on GitHub', href: 'https://github.com/code-savan/veylit' },
  ],
};

export const featured: Project[] = [
  {
    slug: 'morrnaire',
    tone: '#10231b',
    accent: '#d6b27a',
    name: 'Morrnaire',
    kind: 'Studio website and lead tools',
    year: '2026',
    status: 'live',
    summary: 'The site for the web studio I founded.',
    detail:
      'A full rebuild with smooth scroll, a Three.js footer and hover previews of client sites, then a speed pass that took the mobile performance score from 33 to 97 and cut homepage JavaScript from 204 kB to 122 kB. It also runs a free website audit tool and 21 small web tools.',
    stack: ['Next.js', 'GSAP', 'Lenis', 'Three.js', 'Framer Motion'],
    image: '/work/morrnaire-long.webp',
    long: true,
    links: [{ label: 'Visit morrnaire.com.ng', href: 'https://www.morrnaire.com.ng' }],
  },
  {
    slug: 'swiftvult',
    tone: '#14112f',
    accent: '#ff8a3d',
    name: 'SwiftVult',
    kind: 'Fintech startup',
    year: '2026',
    status: 'building',
    summary: 'One Naira wallet for verification numbers, eSIMs, gift cards and bills.',
    detail:
      'You top up once by bank transfer, then buy verification codes, travel eSIMs, gift cards, airtime and bills in seconds. I designed and built the whole product: the vault-themed site with phone demos, accounts, the wallet and the purchase flows. It’s in private testing ahead of launch.',
    stack: ['Next.js 16', 'Clerk', 'Supabase', 'Postgres', 'Paystack'],
    image: '/work/swiftvult-long.webp',
    long: true,
    links: [{ label: 'Visit swiftvult.com', href: 'https://www.swiftvult.com' }],
  },
  {
    slug: 'ajopay',
    tone: '#0c0d10',
    accent: '#7fe0a8',
    name: 'AjoPay',
    kind: 'Fintech mobile app',
    year: '2025',
    status: 'building',
    summary: 'Group savings circles, run from your phone.',
    detail:
      'People create a savings circle, fund wallets with cards, contribute on schedule and see every payout. I’m building the Expo app, the rate-limited Express API behind it, and the Stripe and Supabase plumbing. It’s in development and not public yet.',
    stack: ['React Native', 'Expo', 'Express', 'Stripe', 'Supabase'],
    image: '/work/ajopay.webp',
    links: [],
  },
  {
    slug: 'leadlabs',
    tone: '#0f1714',
    accent: '#ff6a45',
    name: 'Instant LeadLabs',
    kind: 'AI product',
    year: '2026',
    status: 'demo',
    summary: 'Websites that answer every lead in about a second.',
    detail:
      'An AI chat assistant for local service businesses, running on edge functions with a separate profile per site, plus a generator that turns a short brief into a personalised preview site and chatbot. The demo is a fictional roofing company; open it and ask the chat a question.',
    stack: ['React', 'Vercel Edge', 'LLM APIs', 'Node.js'],
    image: '/work/peak-roofing-long.webp',
    long: true,
    links: [
      { label: 'Try the demo', href: 'https://demo.instantleadlabs.com' },
      { label: 'Visit instantleadlabs.com', href: 'https://www.instantleadlabs.com' },
    ],
  },
  {
    slug: 'shakara',
    tone: '#2a201a',
    accent: '#e2bf98',
    name: 'Shakara Beauty Lounge',
    kind: 'Luxury salon website',
    year: '2026',
    status: 'live',
    summary: 'A beauty lounge site that sells the experience before you walk in.',
    detail:
      'Video reels for each service (hair, nails, spa and lashes), appointment booking, Google reviews on the page and live Paystack checkout, wrapped in an editorial look with serif type and warm tones.',
    stack: ['Next.js 16', 'React 19', 'Tailwind CSS', 'Paystack'],
    image: '/work/shakara-long.webp',
    long: true,
    links: [{ label: 'Visit shakarabeautylounge.com', href: 'https://www.shakarabeautylounge.com' }],
  },
];

export const more: { name: string; what: string; stack: string; href: string; thumb?: string; kind: string }[] = [
  { name: 'G-Filled Group', what: 'Property verification and real estate site', stack: 'Next.js', href: 'https://gfilled-group.vercel.app', thumb: '/reel/gfilled.webp', kind: 'Real estate' },
  { name: 'Redline', what: 'Real-time 3D car configurator', stack: 'Three.js, React Three Fiber', href: 'https://redline-rosy.vercel.app', thumb: '/reel/redline.webp', kind: '3D web' },
  { name: 'Isoh Legal Consultants', what: 'Law firm website', stack: 'Next.js', href: 'https://isoh.vercel.app', thumb: '/reel/isoh.webp', kind: 'Law firm' },
  { name: 'Collins Onyeaji Foundation', what: 'Education charity site with donations', stack: 'Next.js', href: 'https://www.collinsonyeaji.org', thumb: '/reel/collins.webp', kind: 'Charity' },
  { name: 'BAUC International', what: 'Real estate site with an admin backend', stack: 'Next.js, Node.js', href: 'https://www.baucinternational.com', thumb: '/reel/bauc.webp', kind: 'Real estate' },
  { name: 'Cold Caller CRM', what: 'In-browser calling and lead tracking', stack: 'Next.js, Twilio Voice, PocketBase', href: 'https://github.com/code-savan/coldcaller-crm', kind: 'Sales tool' },
  { name: 'Stream', what: 'Video meetings with rooms and screen share', stack: 'Next.js, Stream SDK, Clerk', href: 'https://github.com/code-savan/stream', kind: 'Video app' },
  { name: 'Open WA', what: 'Self-hosted WhatsApp automation API', stack: 'Express, Docker', href: 'https://github.com/code-savan/open-wa', kind: 'API service' },
];

export const capabilities = [
  {
    icon: 'web' as const,
    title: 'Web apps and websites',
    body: 'Fast, well-made sites and full products with accounts, payments, dashboards and admin panels.',
    tools: 'Next.js, React, TypeScript, Tailwind, Node.js, Postgres, Supabase',
  },
  {
    icon: 'mobile' as const,
    title: 'Mobile apps',
    body: 'Cross-platform iOS and Android apps that share one codebase and talk to a real backend.',
    tools: 'React Native, Expo, Stripe, Supabase, Firebase',
  },
  {
    icon: 'mac' as const,
    title: 'Mac software',
    body: 'Native macOS apps that feel at home on the system, down to the animation curves.',
    tools: 'Swift, SwiftUI, AppKit',
  },
  {
    icon: 'ai' as const,
    title: 'AI features',
    body: 'Chat assistants, lead response and automations wired into the product, not bolted on.',
    tools: 'OpenAI, Gemini, Groq, Vercel AI SDK, n8n',
  },
];

export const now = [
  { label: 'Shipping', value: 'Veylit 2.2 for Mac' },
  { label: 'Building', value: 'AjoPay for iOS and Android' },
  { label: 'Open to', value: 'Remote roles, contracts, collaborations' },
];

export const timeline = [
  { when: '2024 to now', what: 'Web and IT developer', where: 'British AUC', note: 'Websites, admin panels and course systems for an education group.' },
  { when: '2023 to now', what: 'Founder and lead engineer', where: 'Morrnaire', note: 'A web studio building sites and apps for businesses.' },
  { when: '2023 to 2024', what: 'No-code developer', where: 'ICIR', note: 'News and editorial platforms with a CMS backend.' },
  { when: '2018 to now', what: 'Freelance full stack developer', where: 'Independent', note: 'Client work in real estate, health, education, law and e-commerce.' },
];
