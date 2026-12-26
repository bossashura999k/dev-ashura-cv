export const SITE = {
  brand: 'dev-ashura.cv',
  name: 'Ashura IZZI',
  fullName: 'Obire Oviemena Israel',
  role: 'Backend & Full-Stack Engineer',
  location: 'Nigeria (WAT · UTC+1)',
  waNumber: '2347081472383',
  waDisplay: '+234 708 147 2383',
  email: 'dev.ashuraizzi@gmail.com',
  xUrl: 'https://x.com/Ashura999k',
  xHandle: '@Ashura999k',
  githubUrl: 'https://github.com/bossashura999k',
  portfolioUrl: 'https://ashura.site',
  availability: '3 client slots open',
}

export function waLink(message: string): string {
  return `https://wa.me/${SITE.waNumber}?text=${encodeURIComponent(message)}`
}

export interface PackageTier {
  id: string
  name: string
  badge?: string
  featured?: boolean
  tagline: string
  ngn: string
  usd: string
  delivery: string
  features: string[]
  ctaLabel: string
  waMessage: string
}

export const PACKAGES: PackageTier[] = [
  {
    id: 'starter',
    name: 'Starter Store',
    tagline: 'Clean mobile-first site + Paystack checkout + instant WhatsApp order summary.',
    ngn: '₦50,000',
    usd: '$35',
    delivery: '2–3 days',
    features: [
      'Custom React storefront tailored to your brand',
      'Paystack payment buttons (Card, Transfer, USSD)',
      'Structured click-to-WhatsApp order slip',
      'Mobile-first layout built for IG/TikTok traffic',
      'Free static hosting setup & SSL',
      '7 days post-launch bug support',
    ],
    ctaLabel: 'Book Starter — ₦50K',
    waMessage:
      'Hi Ashura! I want the Starter Store package (₦50,000) — mobile storefront + Paystack + WhatsApp checkout. My business sells: ',
  },
  {
    id: 'pro',
    name: 'Automated Pro',
    badge: 'Highest ROI',
    featured: true,
    tagline: 'Full webhook verification so zero fake alerts or missed orders slip through.',
    ngn: '₦100,000',
    usd: '$70',
    delivery: '4–6 days',
    features: [
      'Everything in Starter Store',
      'Node.js + Express Paystack webhook verification',
      'HMAC SHA-512 check + idempotency lock (no double orders)',
      'PostgreSQL order log & lightweight admin view',
      'Auto-verified receipt sent to WhatsApp / email',
      'Custom domain hookup + 14 days priority support',
    ],
    ctaLabel: 'Book Automated Pro — ₦100K',
    waMessage:
      'Hi Ashura! I want the Automated Pro package (₦100,000) with webhook-verified Paystack checkout and order log. My business sells: ',
  },
  {
    id: 'sprint',
    name: 'Backend / API Sprint',
    tagline: 'Fixed-scope engineering for startups, agencies, and teams with real codebases.',
    ngn: 'From ₦150,000',
    usd: 'From $120',
    delivery: '3–5 days',
    features: [
      'Node.js, Express, PostgreSQL, or Java REST APIs',
      'Payment & webhook integrations (Paystack, Polar.sh)',
      'Spreadsheet / CSV to live intake & review portal',
      'Auth flows, validation, and database migrations',
      'Clean GitHub PRs & deployment documentation',
      'Async updates via WhatsApp, email, or Slack',
    ],
    ctaLabel: 'Scope a Sprint',
    waMessage:
      'Hi Ashura! I need a Backend / API Sprint (from ₦150,000 / $120). Here is what I need built: ',
  },
]

export interface DemoStore {
  id: string
  label: string
  storeName: string
  handle: string
  accent: string
  items: {
    id: string
    name: string
    meta: string
    price: number
    tag: string
  }[]
}

export const DEMO_STORES: DemoStore[] = [
  {
    id: 'kicks',
    label: 'Sneakers',
    storeName: 'Lagos Heat Kicks',
    handle: '@lagosheatkicks',
    accent: '#00C896',
    items: [
      { id: 'k1', name: 'Runner Low "Bone"', meta: 'Size 42–45 · Free dust bag', price: 38000, tag: 'Bestseller' },
      { id: 'k2', name: 'Court Classic White', meta: 'Size 40–44 · Leather upper', price: 32500, tag: 'In stock' },
      { id: 'k3', name: 'Sneaker Care Kit', meta: 'Foam + brush + microfiber', price: 8500, tag: 'Add-on' },
    ],
  },
  {
    id: 'glow',
    label: 'Skincare',
    storeName: 'Dew & Shea Studio',
    handle: '@dewandshea.ng',
    accent: '#F59E0B',
    items: [
      { id: 'g1', name: 'Vitamin C Glow Serum', meta: '30ml · Brightening blend', price: 14500, tag: 'Bestseller' },
      { id: 'g2', name: 'Raw Whipped Shea Balm', meta: '200g · Unscented grade A', price: 9000, tag: 'Fresh batch' },
      { id: 'g3', name: 'Complete AM/PM Trio', meta: 'Cleanser + serum + SPF', price: 29500, tag: 'Save 15%' },
    ],
  },
  {
    id: 'bakes',
    label: 'Food & Cakes',
    storeName: 'CrumbCraft Abuja',
    handle: '@crumbcraft.abj',
    accent: '#38BDF8',
    items: [
      { id: 'b1', name: 'Bento Cake + Cupcakes', meta: '4" cake · 5 swirl cupcakes', price: 19000, tag: 'Same day' },
      { id: 'b2', name: 'Small Chops Party Box', meta: 'Serves 6 · Hot delivery', price: 24000, tag: 'Weekend fav' },
      { id: 'b3', name: 'Caramel Cinnamon Box', meta: 'Box of 6 · Cream glaze', price: 12000, tag: 'Fresh' },
    ],
  },
]

export const DELIVERY_ZONES = [
  { city: 'Lagos (Mainland / Island)', fee: 3500 },
  { city: 'Abuja (FCT)', fee: 3000 },
  { city: 'Port Harcourt / Warri', fee: 4500 },
  { city: 'Store Pickup', fee: 0 },
]

export const PROOF_PROJECTS = [
  {
    title: 'Applicant Intake CLI',
    tag: 'FlexiSAF Backend Pathway',
    stack: ['Java', 'CSV Persistence', 'Review Workflow'],
    summary:
      'Built for the FlexiSAF backend engineering program: structured applicant intake, validation, review status updates, and reliable data persistence.',
    url: 'https://ashura.site',
  },
  {
    title: 'ETH Log Explorer',
    tag: 'Web3 Utility Tool',
    stack: ['JavaScript', 'EVM Networks', 'Bitcoin'],
    summary:
      'Multi-network wallet token transfer and event log scanner built to inspect on-chain transactions quickly without cluttered dashboards.',
    url: 'https://ashura.site',
  },
  {
    title: 'Circuits & Breadboard Lab',
    tag: 'Interactive Browser Lab',
    stack: ['Frontend State', 'Simulation', 'EE Fundamentals'],
    summary:
      'Digital electrical engineering playground and virtual breadboard sketchpad allowing students to wire layouts directly in the browser.',
    url: 'https://ashura.site',
  },
  {
    title: 'Linux & Security Discipline',
    tag: 'HTB Academy · Guides',
    stack: ['Kali Linux', 'HMAC Webhooks', 'API Hygiene'],
    summary:
      'Hands-on cybersecurity fundamentals reflected directly in production backend work—signature verification, input validation, and replay protection.',
    url: 'https://ashura.site',
  },
]

export const FAQS = [
  {
    q: 'Do I have to pay monthly hosting or website fees?',
    a: 'For the Starter Store (₦50,000), hosting runs free on GitHub Pages with SSL included—you only pay if you buy your own custom domain name (~₦15k–₦25k/yr for .com.ng or .com). For Automated Pro, the lightweight Node.js webhook backend can start on a low-cost or free-tier cloud host and only scale when your order volume grows.',
  },
  {
    q: 'How does money reach my bank account?',
    a: 'Payments go straight into your own Paystack business account—I never hold your customer funds. Paystack charges 1.5% + ₦100 per local transaction (the ₦100 is waived below ₦2,500, and total local fee is capped at ₦2,000) and settles straight to your Nigerian bank account on T+1 schedule.',
  },
  {
    q: 'How does Automated Pro stop fake transfer alerts?',
    a: 'Screenshot receipts are never trusted. Before an order is marked PAID, your backend waits for Paystack’s server-to-server webhook, verifies its HMAC SHA-512 cryptographic signature, checks the exact Naira amount and reference, and writes it once to PostgreSQL (idempotency lock). Only then is the verified receipt generated.',
  },
  {
    q: 'How do payments and delivery work when hiring you?',
    a: '50% deposit starts the build after we agree on scope on WhatsApp. You review the working live site and test checkout yourself before paying the final 50% balance. Everything is pushed cleanly to your own GitHub/hosting accounts so you fully own your code.',
  },
  {
    q: 'Can you work with international clients in USD?',
    a: 'Yes. Toggle pricing to USD above—global clients can hire me for fixed-scope Node.js, Express, PostgreSQL, or payment webhook sprints starting from $120, settled via Polar.sh or agreed cross-border payout rails.',
  },
  {
    q: 'Can I update product prices or add new items myself?',
    a: 'Yes. Every storefront keeps products in a single clean data list (or PostgreSQL database in Automated Pro) with a 2-minute guide showing you how to add items, swap prices, or mark something sold out without touching layout code.',
  },
]

export function formatNgn(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`
}

export function calcPaystackFee(amount: number): { fee: number; net: number; waivedFlat: boolean; capped: boolean } {
  if (!Number.isFinite(amount) || amount <= 0) {
    return { fee: 0, net: 0, waivedFlat: false, capped: false }
  }
  const waivedFlat = amount < 2500
  const raw = amount * 0.015 + (waivedFlat ? 0 : 100)
  const capped = raw > 2000
  const fee = Math.round(Math.min(raw, 2000))
  return { fee, net: Math.max(0, Math.round(amount - fee)), waivedFlat, capped }
}
