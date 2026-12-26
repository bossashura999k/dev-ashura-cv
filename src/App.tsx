import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Github,
  Mail,
  MessageCircle,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react'
import { Navbar } from './components/Navbar'
import { InteractiveDemo } from './components/InteractiveDemo'
import { FeeCalculator } from './components/FeeCalculator'
import { FaqAccordion } from './components/FaqAccordion'
import { PACKAGES, PROOF_PROJECTS, SITE, waLink } from './data/site'

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
}

export default function App() {
  const [currency, setCurrency] = useState<'NGN' | 'USD'>('NGN')
  const [emailCopied, setEmailCopied] = useState(false)

  function copyEmail() {
    navigator.clipboard?.writeText(SITE.email).then(() => {
      setEmailCopied(true)
      window.setTimeout(() => setEmailCopied(false), 1800)
    })
  }

  return (
    <div id="top" className="relative min-h-screen bg-ink-950 text-zinc-100">
      {/* Subtle architectural background */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="bg-grid-subtle mask-radial-fade absolute inset-0" />
        <div className="absolute left-1/2 top-[-120px] h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-pay-500/[0.11] blur-[120px]" />
      </div>

      <Navbar />

      <main>
        {/* HERO */}
        <section className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-20">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 rounded-full border border-pay-500/30 bg-pay-500/10 px-3.5 py-1.5 font-mono text-xs text-pay-400"
            >
              <Zap className="h-3.5 w-3.5" />
              Paystack Checkout · Verified WhatsApp Receipts
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="mt-6 font-display text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-6xl"
            >
              Stop losing sales to{' '}
              <span className="bg-gradient-to-r from-pay-400 to-emerald-300 bg-clip-text text-transparent">
                fake alerts
              </span>{' '}
              &amp; messy DM orders.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg"
            >
              I build fast, mobile-first order websites wired directly to{' '}
              <span className="text-zinc-200">Paystack</span> and{' '}
              <span className="text-zinc-200">WhatsApp</span>—so customers pay in 30 seconds and you only ship orders that are actually verified. Built by{' '}
              <span className="text-zinc-200">{SITE.name}</span> ({SITE.role}).
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <a
                href="#demo"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-pay-500 px-6 py-3.5 text-sm font-semibold text-ink-950 shadow-glow transition hover:bg-pay-400"
              >
                Try the live checkout demo
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={waLink(
                  'Hi Ashura! I want to get a Paystack + WhatsApp order website for my business.',
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white/25 hover:bg-white/[0.08]"
              >
                <MessageCircle className="h-4 w-4 text-pay-400" />
                Chat on WhatsApp
              </a>
            </motion.div>

            {/* Quick metric strip */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4"
            >
              {[
                { label: 'Starting price', value: '₦50,000', sub: 'Fixed scope' },
                { label: 'Turnaround', value: '2–6 days', sub: 'Live preview first' },
                { label: 'Fake alerts', value: 'Zero', sub: 'Webhook verified' },
                { label: 'Payouts', value: 'T+1 bank', sub: 'Direct via Paystack' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/[0.07] bg-ink-900/60 p-4"
                >
                  <div className="font-mono text-lg font-semibold text-white sm:text-xl">
                    {stat.value}
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-zinc-300">{stat.label}</div>
                  <div className="font-mono text-[10px] text-zinc-500">{stat.sub}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* PROBLEM VS SOLUTION */}
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <motion.div {...fadeUp} className="grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl border border-red-500/20 bg-red-500/[0.03] p-6 sm:p-7">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-red-400">
                <ShieldAlert className="h-4 w-4" />
                Manual DM Ordering
              </div>
              <h2 className="mt-3 font-display text-xl font-bold text-white">
                Where Nigerian vendors leak sales every day
              </h2>
              <ul className="mt-5 space-y-3 text-sm text-zinc-400">
                {[
                  '“How much? Is size 42 available?” repeated 40 times a day.',
                  '“Send account number” → buyer disappears before paying.',
                  'Edited transfer screenshots & fake bank alerts slipping past busy staff.',
                  'Lost addresses and wrong items buried across WhatsApp & IG chats.',
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-400/80" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-pay-500/25 bg-pay-500/[0.04] p-6 sm:p-7">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-pay-400">
                <ShieldCheck className="h-4 w-4" />
                dev-ashura.cv Automated Flow
              </div>
              <h2 className="mt-3 font-display text-xl font-bold text-white">
                Clean link in your bio. Verified cash in your bank.
              </h2>
              <ul className="mt-5 space-y-3 text-sm text-zinc-300">
                {[
                  'Buyers tap your link, pick items + delivery city, and see the exact total.',
                  'Paystack handles Card, Bank Transfer & USSD straight to your account.',
                  'Webhook verifies signature + exact amount before marking any order PAID.',
                  'You get one neat, ready-to-dispatch WhatsApp order receipt every time.',
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-pay-400" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </section>

        {/* INTERACTIVE LIVE DEMO */}
        <section id="demo" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-20">
          <motion.div {...fadeUp} className="mb-8 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-wider text-pay-400">
              Interactive Simulator
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Test the exact flow before you spend a single Naira
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Switch store niches, add items, simulate a Paystack payment, and watch the backend webhook verify the order and generate your WhatsApp receipt.
            </p>
          </motion.div>

          <InteractiveDemo />
        </section>

        {/* PRICING */}
        <section id="pricing" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-20">
          <motion.div
            {...fadeUp}
            className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
          >
            <div className="max-w-xl">
              <span className="font-mono text-xs uppercase tracking-wider text-pay-400">
                Simple Fixed Pricing
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                No hidden retainers. Pay once, own your site.
              </h2>
              <p className="mt-2.5 text-sm text-zinc-400">
                50% deposit to start · 50% only after you test and approve the live build.
              </p>
            </div>

            {/* Currency toggle */}
            <div className="inline-flex self-start rounded-xl border border-white/[0.09] bg-ink-900 p-1 sm:self-auto">
              {(['NGN', 'USD'] as const).map((cur) => (
                <button
                  key={cur}
                  type="button"
                  onClick={() => setCurrency(cur)}
                  className={`relative rounded-lg px-4 py-2 font-mono text-xs font-semibold transition ${
                    currency === cur ? 'text-ink-950' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {currency === cur && (
                    <motion.span
                      layoutId="currency-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-pay-500"
                    />
                  )}
                  <span className="relative z-10">
                    {cur === 'NGN' ? '₦ NGN (Nigeria)' : '$ USD (Global)'}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {PACKAGES.map((pkg, i) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className={`relative flex flex-col justify-between rounded-3xl border p-6 sm:p-7 ${
                  pkg.featured
                    ? 'border-pay-500/50 bg-gradient-to-b from-pay-500/[0.09] to-ink-900 shadow-glow'
                    : 'border-white/[0.08] bg-ink-900/75'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-white">{pkg.name}</h3>
                    {pkg.badge && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-pay-500 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide text-ink-950">
                        <Sparkles className="h-3 w-3" />
                        {pkg.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-zinc-400">{pkg.tagline}</p>

                  <div className="mt-6 flex items-baseline gap-2">
                    <span className="font-mono text-3xl font-bold tracking-tight text-white">
                      {currency === 'NGN' ? pkg.ngn : pkg.usd}
                    </span>
                    <span className="font-mono text-xs text-zinc-500">one-time</span>
                  </div>

                  <div className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400">
                    <Clock className="h-3.5 w-3.5 text-pay-400" />
                    Delivery: {pkg.delivery}
                  </div>

                  <ul className="mt-6 space-y-3 border-t border-white/[0.08] pt-6 text-sm text-zinc-300">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-pay-400" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={waLink(pkg.waMessage)}
                  target="_blank"
                  rel="noreferrer"
                  className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    pkg.featured
                      ? 'bg-pay-500 text-ink-950 hover:bg-pay-400'
                      : 'border border-white/15 bg-white/5 text-white hover:bg-white/10'
                  }`}
                >
                  <MessageCircle className="h-4 w-4" />
                  {currency === 'NGN'
                    ? pkg.ctaLabel
                    : pkg.id === 'starter'
                      ? 'Book Starter — $35'
                      : pkg.id === 'pro'
                        ? 'Book Pro — $70'
                        : 'Scope a Sprint — $120+'}
                </a>
              </motion.div>
            ))}
          </div>

          <FeeCalculator />
        </section>

        {/* PROOF / ENGINEERING WORK */}
        <section id="work" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-20">
          <motion.div
            {...fadeUp}
            className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
          >
            <div className="max-w-xl">
              <span className="font-mono text-xs uppercase tracking-wider text-pay-400">
                Engineering Proof
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Real backend discipline—not drag-and-drop templates
              </h2>
            </div>
            <a
              href={SITE.portfolioUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-pay-400 hover:text-emerald-300"
            >
              Explore full lab on ashura.site
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </motion.div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {PROOF_PROJECTS.map((project, i) => (
              <motion.a
                key={project.title}
                href={project.url}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-ink-900/70 p-6 transition hover:border-pay-500/40 hover:bg-ink-900"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-pay-400">
                      <Terminal className="h-3.5 w-3.5" />
                      {project.tag}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-zinc-500 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-pay-400" />
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{project.summary}</p>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.08] bg-ink-950 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.a>
            ))}
          </div>
        </section>

        {/* 3-STEP PROCESS */}
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <motion.div {...fadeUp}>
            <span className="font-mono text-xs uppercase tracking-wider text-pay-400">
              How It Works
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              From WhatsApp message to live orders in 3 steps
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {[
                {
                  step: '01',
                  title: 'Send your products & pick a package',
                  desc: 'Drop a quick message on WhatsApp with what you sell, sample prices, and delivery areas. We confirm scope in minutes.',
                },
                {
                  step: '02',
                  title: '50% deposit & live preview link',
                  desc: 'I build your storefront and wire up Paystack + WhatsApp. You tap through the real preview on your phone before launch.',
                },
                {
                  step: '03',
                  title: 'Launch & get paid directly',
                  desc: 'Put your link in your Instagram/TikTok/WhatsApp bio. Customers pay smoothly and funds settle directly to your bank (T+1).',
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-white/[0.08] bg-ink-900/60 p-6"
                >
                  <span className="font-mono text-xs font-semibold text-pay-400">
                    STEP {item.step}
                  </span>
                  <h3 className="mt-2 font-display text-base font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-4xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-20">
          <motion.div {...fadeUp} className="mb-8 text-center">
            <span className="font-mono text-xs uppercase tracking-wider text-pay-400">FAQ</span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Quick answers before you book
            </h2>
          </motion.div>
          <FaqAccordion />
        </section>

        {/* FINAL CTA */}
        <section className="mx-auto max-w-6xl px-4 pb-20 pt-8 sm:px-6">
          <motion.div
            {...fadeUp}
            className="relative overflow-hidden rounded-3xl border border-pay-500/30 bg-gradient-to-br from-pay-500/[0.12] via-ink-900 to-ink-950 p-8 sm:p-12"
          >
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-pay-400">
                <span className="h-2 w-2 rounded-full bg-pay-500 shadow-[0_0_10px_#00C896]" />
                {SITE.availability} this week
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Ready to turn your bio link into a real checkout?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                Send a message on WhatsApp with what you sell—or email for global Node.js / PostgreSQL backend sprints. Reply usually within the hour ({SITE.location}).
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={waLink(
                    'Hi Ashura! I want to book one of your open slots for a Paystack + WhatsApp website.',
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-pay-500 px-6 py-3.5 text-sm font-semibold text-ink-950 transition hover:bg-pay-400"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp {SITE.waDisplay}
                </a>
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  <Mail className="h-4 w-4 text-pay-400" />
                  {SITE.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 px-4 py-3.5 font-mono text-xs text-zinc-300 transition hover:border-white/25 hover:text-white"
                >
                  <Copy className="h-3.5 w-3.5" />
                  {emailCopied ? 'Email copied!' : 'Copy email'}
                </button>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/[0.07] bg-ink-950">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 text-xs text-zinc-500 sm:flex-row sm:items-center sm:px-6">
          <div>
            <span className="font-display font-semibold text-zinc-200">{SITE.brand}</span>
            <span className="mx-2 text-zinc-700">·</span>
            <span>
              {SITE.fullName} ({SITE.name})
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={SITE.portfolioUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-white"
            >
              ashura.site
              <ArrowUpRight className="h-3 w-3" />
            </a>
            <a
              href={SITE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-white"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
            <a
              href={SITE.xUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-white"
            >
              X ({SITE.xHandle})
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
