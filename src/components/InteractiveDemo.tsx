import { useState, useMemo, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  CheckCircle2,
  Code2,
  Copy,
  CreditCard,
  Landmark,
  Loader2,
  MessageCircle,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Terminal,
  X,
} from 'lucide-react'
import {
  DEMO_STORES,
  DELIVERY_ZONES,
  formatNgn,
  waLink,
} from '../data/site'

type PaymentMethod = 'transfer' | 'card' | 'ussd'
type CheckoutPhase = 'idle' | 'modal' | 'verifying' | 'verified'

interface VerifyStep {
  label: string
  detail: string
}

const VERIFY_STEPS: VerifyStep[] = [
  { label: 'POST /webhooks/paystack', detail: 'Received charge.success event' },
  { label: 'Verify x-paystack-signature', detail: 'HMAC SHA-512 matched secret key' },
  { label: 'Idempotency & amount check', detail: 'Ref unused · kobo total exact' },
  { label: 'INSERT INTO orders', detail: 'Saved as PAID in PostgreSQL' },
]

function makeReference(): string {
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase()
  return `ASH-${new Date().getFullYear()}-${rand}`
}

export function InteractiveDemo() {
  const [storeId, setStoreId] = useState(DEMO_STORES[0].id)
  const [viewMode, setViewMode] = useState<'store' | 'webhook'>('store')
  const [cart, setCart] = useState<Record<string, number>>({ k1: 1 })
  const [zoneIdx, setZoneIdx] = useState(0)
  const [customerName, setCustomerName] = useState('Chinedu Okafor')
  const [customerPhone, setCustomerPhone] = useState('0803 555 0194')
  const [method, setMethod] = useState<PaymentMethod>('transfer')
  const [phase, setPhase] = useState<CheckoutPhase>('idle')
  const [verifyIndex, setVerifyIndex] = useState(-1)
  const [reference, setReference] = useState(() => makeReference())
  const [copied, setCopied] = useState(false)

  const store = useMemo(
    () => DEMO_STORES.find((s) => s.id === storeId) ?? DEMO_STORES[0],
    [storeId],
  )
  const zone = DELIVERY_ZONES[zoneIdx]

  const cartLines = useMemo(
    () =>
      store.items
        .filter((item) => (cart[item.id] ?? 0) > 0)
        .map((item) => ({
          ...item,
          qty: cart[item.id],
          lineTotal: item.price * cart[item.id],
        })),
    [store, cart],
  )

  const subtotal = cartLines.reduce((sum, l) => sum + l.lineTotal, 0)
  const total = subtotal + (cartLines.length > 0 ? zone.fee : 0)

  function handleSelectStore(id: string) {
    setStoreId(id)
    const nextStore = DEMO_STORES.find((s) => s.id === id) ?? DEMO_STORES[0]
    setCart({ [nextStore.items[0].id]: 1 })
    setPhase('idle')
    setVerifyIndex(-1)
    setReference(makeReference())
  }

  function updateQty(id: string, delta: number) {
    setCart((prev) => {
      const next = Math.max(0, (prev[id] ?? 0) + delta)
      if (next === 0) {
        const copy = { ...prev }
        delete copy[id]
        return copy
      }
      return { ...prev, [id]: next }
    })
  }

  function startVerification() {
    setPhase('verifying')
    setVerifyIndex(0)
  }

  useEffect(() => {
    if (phase !== 'verifying') return
    if (verifyIndex >= VERIFY_STEPS.length - 1) {
      const doneTimer = window.setTimeout(() => setPhase('verified'), 650)
      return () => window.clearTimeout(doneTimer)
    }
    const timer = window.setTimeout(() => {
      setVerifyIndex((i) => i + 1)
    }, 520)
    return () => window.clearTimeout(timer)
  }, [phase, verifyIndex])

  const receiptText = useMemo(() => {
    const itemsBlock = cartLines
      .map((l) => `• ${l.qty}x ${l.name} — ${formatNgn(l.lineTotal)}`)
      .join('\n')
    return [
      `VERIFIED ORDER — ${store.storeName}`,
      `Status: PAID (Paystack Webhook Verified)`,
      `Ref: ${reference}`,
      `Channel: ${method === 'transfer' ? 'Bank Transfer' : method === 'card' ? 'Debit Card' : 'USSD'}`,
      `------------------------`,
      itemsBlock,
      `Delivery (${zone.city}): ${formatNgn(zone.fee)}`,
      `TOTAL PAID: ${formatNgn(total)}`,
      `------------------------`,
      `Customer: ${customerName || 'Demo Buyer'}`,
      `Phone: ${customerPhone || 'N/A'}`,
      ``,
      `(Sent from the live demo on dev-ashura.cv — I want a site like this!)`,
    ].join('\n')
  }, [cartLines, store.storeName, reference, method, zone, total, customerName, customerPhone])

  const webhookPayload = useMemo(
    () =>
      JSON.stringify(
        {
          event: 'charge.success',
          data: {
            reference,
            status: 'success',
            amount: total * 100,
            currency: 'NGN',
            channel: method,
            customer: {
              first_name: (customerName || 'Demo').split(' ')[0],
              phone: customerPhone || '08035550194',
            },
            metadata: {
              store: store.storeName,
              delivery_city: zone.city,
              items_count: cartLines.reduce((n, l) => n + l.qty, 0),
            },
          },
          verification: {
            signature_header: 'x-paystack-signature: hmac_sha512_verified',
            idempotency_key: reference,
            order_persisted: phase === 'verified',
          },
        },
        null,
        2,
      ),
    [reference, total, method, customerName, customerPhone, store.storeName, zone.city, cartLines, phase],
  )

  function copyReceipt() {
    navigator.clipboard?.writeText(receiptText).then(() => {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    })
  }

  function resetDemo() {
    setPhase('idle')
    setVerifyIndex(-1)
    setReference(makeReference())
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-white/[0.09] bg-ink-900/90 shadow-2xl">
      {/* Window chrome */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-ink-950/90 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-pay-500/80" />
          </div>
          <div className="rounded-md border border-white/[0.07] bg-ink-900 px-2.5 py-1 font-mono text-[11px] text-zinc-400">
            https://demo.dev-ashura.cv/{store.id}
          </div>
        </div>

        <div className="flex items-center gap-1 rounded-lg border border-white/[0.08] bg-ink-900 p-1">
          <button
            type="button"
            onClick={() => setViewMode('store')}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition ${
              viewMode === 'store'
                ? 'bg-white/10 text-white'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            Storefront
          </button>
          <button
            type="button"
            onClick={() => setViewMode('webhook')}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition ${
              viewMode === 'webhook'
                ? 'bg-pay-500/15 text-pay-400'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Code2 className="h-3.5 w-3.5" />
            Webhook JSON
          </button>
        </div>
      </div>

      {/* Store niche switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] bg-ink-900 px-4 py-3 sm:px-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
            Try a niche:
          </span>
          {DEMO_STORES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => handleSelectStore(s.id)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                storeId === s.id
                  ? 'border-pay-500/60 bg-pay-500/15 text-pay-400'
                  : 'border-white/10 text-zinc-400 hover:border-white/25 hover:text-white'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <span className="font-mono text-[11px] text-zinc-500">
          Simulated · No real money charged
        </span>
      </div>

      {/* Main body */}
      <AnimatePresence mode="wait">
        {viewMode === 'webhook' ? (
          <motion.div
            key="webhook"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="grid gap-5 p-4 sm:p-6 lg:grid-cols-5"
          >
            <div className="lg:col-span-3">
              <div className="mb-2 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-pay-400">
                  <Terminal className="h-3.5 w-3.5" />
                  Incoming Paystack Webhook Payload
                </span>
                <span className="rounded bg-pay-500/15 px-2 py-0.5 font-mono text-[10px] text-pay-400">
                  HTTP 200 OK
                </span>
              </div>
              <pre className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-ink-950 p-4 font-mono text-xs leading-relaxed text-zinc-300">
                {webhookPayload}
              </pre>
            </div>
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.08] bg-ink-950/80 p-5 lg:col-span-2">
              <div>
                <h4 className="font-display text-base font-semibold text-white">
                  Why this beats bank screenshot receipts
                </h4>
                <ul className="mt-4 space-y-3 text-sm text-zinc-400">
                  <li className="flex gap-2.5">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-pay-400" />
                    <span>
                      <strong className="text-zinc-200">HMAC SHA-512 check</strong> confirms the event truly came from Paystack servers.
                    </span>
                  </li>
                  <li className="flex gap-2.5">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-pay-400" />
                    <span>
                      <strong className="text-zinc-200">Exact kobo amount check</strong> blocks partial-payment tricks.
                    </span>
                  </li>
                  <li className="flex gap-2.5">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-pay-400" />
                    <span>
                      <strong className="text-zinc-200">Idempotent PostgreSQL log</strong> stops duplicate orders when webhooks retry.
                    </span>
                  </li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => setViewMode('store')}
                className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-white/10"
              >
                Back to Storefront Demo
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={storeId}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="grid gap-6 p-4 sm:p-6 lg:grid-cols-12"
          >
            {/* Left: product catalog */}
            <div className="lg:col-span-7">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-display text-lg font-bold text-white">
                    {store.storeName}
                  </h3>
                  <p className="font-mono text-xs text-zinc-400">{store.handle} · Verified Merchant</p>
                </div>
                <span className="rounded-full border border-pay-500/30 bg-pay-500/10 px-2.5 py-1 font-mono text-[10px] font-medium text-pay-400">
                  Paystack Secured
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {store.items.map((item) => {
                  const qty = cart[item.id] ?? 0
                  return (
                    <div
                      key={item.id}
                      className={`flex flex-col justify-between gap-3 rounded-2xl border p-4 transition sm:flex-row sm:items-center ${
                        qty > 0
                          ? 'border-pay-500/35 bg-pay-500/[0.04]'
                          : 'border-white/[0.07] bg-ink-950/70 hover:border-white/15'
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-display text-sm font-semibold text-white">
                            {item.name}
                          </span>
                          <span className="rounded bg-white/[0.07] px-2 py-0.5 font-mono text-[10px] text-zinc-300">
                            {item.tag}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-zinc-400">{item.meta}</p>
                        <p className="mt-1.5 font-mono text-sm font-semibold text-pay-400">
                          {formatNgn(item.price)}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 self-start sm:self-center">
                        {qty === 0 ? (
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, 1)}
                            className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition hover:border-pay-500/50 hover:bg-pay-500/15 hover:text-pay-400"
                          >
                            <Plus className="h-3.5 w-3.5" />
                            Add
                          </button>
                        ) : (
                          <div className="flex items-center gap-1 rounded-lg border border-pay-500/40 bg-ink-950 p-1">
                            <button
                              type="button"
                              onClick={() => updateQty(item.id, -1)}
                              className="flex h-7 w-7 items-center justify-center rounded-md text-zinc-300 hover:bg-white/10"
                              aria-label={`Remove one ${item.name}`}
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-6 text-center font-mono text-xs font-semibold text-white">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQty(item.id, 1)}
                              className="flex h-7 w-7 items-center justify-center rounded-md text-pay-400 hover:bg-pay-500/15"
                              aria-label={`Add one ${item.name}`}
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Delivery + Customer details */}
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Buyer Name
                  </span>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-ink-950 px-3 py-2 text-sm text-white outline-none transition focus:border-pay-500/60"
                    placeholder="Customer name"
                  />
                </label>
                <label className="block">
                  <span className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Phone / WhatsApp
                  </span>
                  <input
                    type="text"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-ink-950 px-3 py-2 text-sm text-white outline-none transition focus:border-pay-500/60"
                    placeholder="0803..."
                  />
                </label>
              </div>
              <label className="mt-3 block">
                <span className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  Delivery Zone
                </span>
                <select
                  value={zoneIdx}
                  onChange={(e) => setZoneIdx(Number(e.target.value))}
                  className="w-full rounded-xl border border-white/10 bg-ink-950 px-3 py-2 text-sm text-white outline-none transition focus:border-pay-500/60"
                >
                  {DELIVERY_ZONES.map((z, i) => (
                    <option key={z.city} value={i}>
                      {z.city} — {z.fee === 0 ? 'Free' : formatNgn(z.fee)}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {/* Right: Checkout / Verification / Receipt */}
            <div className="flex flex-col rounded-2xl border border-white/[0.08] bg-ink-950 p-4 sm:p-5 lg:col-span-5">
              {phase === 'verified' ? (
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-pay-500/15 px-3 py-1 font-mono text-xs font-semibold text-pay-400">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Verified &amp; Logged
                      </span>
                      <button
                        type="button"
                        onClick={resetDemo}
                        className="inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-white"
                      >
                        <RotateCcw className="h-3 w-3" />
                        Reset
                      </button>
                    </div>
                    <h4 className="mt-3 font-display text-base font-semibold text-white">
                      Instant WhatsApp Order Receipt
                    </h4>
                    <pre className="mt-3 whitespace-pre-wrap rounded-xl border border-pay-500/25 bg-[#0b1a16] p-3.5 font-mono text-[11px] leading-relaxed text-zinc-200">
                      {receiptText}
                    </pre>
                  </div>

                  <div className="mt-4 space-y-2">
                    <a
                      href={waLink(receiptText)}
                      target="_blank"
                      rel="noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-pay-500 px-4 py-3 text-sm font-semibold text-ink-950 transition hover:bg-pay-400"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send Demo Receipt to Ashura
                    </a>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={copyReceipt}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-zinc-200 hover:bg-white/10"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        {copied ? 'Copied!' : 'Copy receipt'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setViewMode('webhook')}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-zinc-200 hover:bg-white/10"
                      >
                        <Code2 className="h-3.5 w-3.5" />
                        Inspect JSON
                      </button>
                    </div>
                  </div>
                </div>
              ) : phase === 'verifying' ? (
                <div className="flex h-full flex-col justify-center py-6">
                  <div className="mb-4 flex items-center gap-2.5">
                    <Loader2 className="h-5 w-5 animate-spin text-pay-400" />
                    <h4 className="font-display text-base font-semibold text-white">
                      Verifying Paystack Webhook…
                    </h4>
                  </div>
                  <div className="space-y-3">
                    {VERIFY_STEPS.map((step, i) => {
                      const done = i < verifyIndex || phase === 'verifying' && i === verifyIndex && i === VERIFY_STEPS.length - 1
                      const active = i === verifyIndex
                      return (
                        <div
                          key={step.label}
                          className={`rounded-xl border px-3.5 py-2.5 transition ${
                            done
                              ? 'border-pay-500/40 bg-pay-500/10'
                              : active
                                ? 'border-amber-400/40 bg-amber-400/10'
                                : 'border-white/[0.06] bg-ink-900/50 opacity-50'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-xs font-medium text-white">
                              {step.label}
                            </span>
                            {done ? (
                              <CheckCircle2 className="h-3.5 w-3.5 text-pay-400" />
                            ) : active ? (
                              <Loader2 className="h-3.5 w-3.5 animate-spin text-amber-400" />
                            ) : null}
                          </div>
                          <p className="mt-0.5 text-[11px] text-zinc-400">{step.detail}</p>
                        </div>
                      )
                    })}
                  </div>
                </div>
              ) : (
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between border-b border-white/[0.07] pb-3">
                      <span className="font-display text-sm font-semibold text-white">
                        Order Summary
                      </span>
                      <span className="font-mono text-[11px] text-zinc-500">{reference}</span>
                    </div>

                    {cartLines.length === 0 ? (
                      <p className="py-10 text-center text-sm text-zinc-500">
                        Add at least one item on the left to test checkout.
                      </p>
                    ) : (
                      <div className="mt-3 space-y-2 text-sm">
                        {cartLines.map((line) => (
                          <div key={line.id} className="flex items-center justify-between text-zinc-300">
                            <span>
                              {line.qty}× {line.name}
                            </span>
                            <span className="font-mono text-xs">{formatNgn(line.lineTotal)}</span>
                          </div>
                        ))}
                        <div className="flex items-center justify-between border-t border-white/[0.06] pt-2 text-xs text-zinc-400">
                          <span>Delivery ({zone.city})</span>
                          <span className="font-mono">{formatNgn(zone.fee)}</span>
                        </div>
                        <div className="flex items-center justify-between border-t border-white/[0.08] pt-3">
                          <span className="font-display text-sm font-semibold text-white">
                            Total
                          </span>
                          <span className="font-mono text-lg font-bold text-pay-400">
                            {formatNgn(total)}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-6">
                    <button
                      type="button"
                      disabled={cartLines.length === 0}
                      onClick={() => setPhase('modal')}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-pay-500 px-4 py-3 text-sm font-semibold text-ink-950 transition hover:bg-pay-400 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ShieldCheck className="h-4 w-4" />
                      Simulate Paystack Checkout
                    </button>
                    <p className="mt-2.5 text-center text-[11px] text-zinc-500">
                      Click to experience the exact flow your customers get.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mock Paystack Modal */}
      <AnimatePresence>
        {phase === 'modal' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 12 }}
              className="w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-ink-900 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] bg-ink-950 px-5 py-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-pay-400">
                    Demo Paystack Checkout
                  </span>
                  <h4 className="font-display text-base font-bold text-white">
                    {store.storeName}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setPhase('idle')}
                  className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white"
                  aria-label="Close modal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-ink-950 px-4 py-3">
                  <span className="text-xs text-zinc-400">Amount due</span>
                  <span className="font-mono text-lg font-bold text-white">
                    {formatNgn(total)}
                  </span>
                </div>

                <p className="mt-4 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  Choose payment channel
                </p>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {[
                    { id: 'transfer' as const, label: 'Transfer', icon: Landmark },
                    { id: 'card' as const, label: 'Card', icon: CreditCard },
                    { id: 'ussd' as const, label: 'USSD', icon: Smartphone },
                  ].map((opt) => {
                    const Icon = opt.icon
                    const active = method === opt.id
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setMethod(opt.id)}
                        className={`flex flex-col items-center gap-1.5 rounded-xl border p-3 text-xs font-medium transition ${
                          active
                            ? 'border-pay-500 bg-pay-500/15 text-pay-400'
                            : 'border-white/10 bg-ink-950 text-zinc-400 hover:border-white/25 hover:text-white'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                        {opt.label}
                      </button>
                    )
                  })}
                </div>

                <div className="mt-4 rounded-xl border border-white/[0.07] bg-ink-950/70 p-3 text-xs text-zinc-400">
                  {method === 'transfer' && (
                    <>
                      Customer transfers <strong className="text-zinc-200">{formatNgn(total)}</strong> to a unique virtual account. Paystack confirms it automatically—no fake alert screenshots.
                    </>
                  )}
                  {method === 'card' && (
                    <>
                      Verve, Mastercard, or Visa processed securely by Paystack with 3DS authentication and instant webhook confirmation.
                    </>
                  )}
                  {method === 'ussd' && (
                    <>
                      Quick bank dial code for customers without banking apps—confirmation fires straight into your WhatsApp order slip.
                    </>
                  )}
                </div>

                <button
                  type="button"
                  onClick={startVerification}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-pay-500 px-4 py-3 text-sm font-semibold text-ink-950 transition hover:bg-pay-400"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Confirm Demo Payment ({formatNgn(total)})
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
