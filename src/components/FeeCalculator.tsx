import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Calculator, Info } from 'lucide-react'
import { calcPaystackFee, formatNgn } from '../data/site'

const PRESETS = [5000, 15000, 35000, 100000, 250000]

export function FeeCalculator() {
  const [amount, setAmount] = useState<number>(35000)
  const result = useMemo(() => calcPaystackFee(amount), [amount])

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45 }}
      className="mt-8 rounded-2xl border border-white/[0.08] bg-ink-900/70 p-5 sm:p-6"
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-md">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-pay-400">
            <Calculator className="h-3.5 w-3.5" />
            Paystack Fee Transparency
          </div>
          <h3 className="mt-2 font-display text-lg font-semibold text-white">
            See what lands in your bank account
          </h3>
          <p className="mt-1 text-sm text-zinc-400">
            Standard local rate: <span className="font-mono text-zinc-200">1.5% + ₦100</span> (₦100 waived under ₦2,500, capped at ₦2,000). Paid straight to your bank on T+1.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setAmount(preset)}
                className={`rounded-md border px-2.5 py-1 font-mono text-xs transition ${
                  amount === preset
                    ? 'border-pay-500/60 bg-pay-500/15 text-pay-400'
                    : 'border-white/10 bg-ink-850 text-zinc-400 hover:border-white/20 hover:text-zinc-200'
                }`}
              >
                {formatNgn(preset)}
              </button>
            ))}
          </div>
        </div>

        <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-3 lg:max-w-xl">
          <label className="rounded-xl border border-white/[0.08] bg-ink-950 p-3.5">
            <span className="block font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              Customer pays
            </span>
            <div className="mt-1 flex items-center gap-1">
              <span className="font-mono text-base text-zinc-400">₦</span>
              <input
                type="number"
                min={0}
                step={500}
                value={amount}
                onChange={(e) => setAmount(Math.max(0, Number(e.target.value) || 0))}
                className="w-full bg-transparent font-mono text-lg font-semibold text-white outline-none"
                aria-label="Order amount in Naira"
              />
            </div>
          </label>

          <div className="rounded-xl border border-white/[0.08] bg-ink-950 p-3.5">
            <span className="block font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              Paystack fee
            </span>
            <div className="mt-1 font-mono text-lg font-semibold text-amber-400">
              {formatNgn(result.fee)}
            </div>
            <span className="mt-0.5 flex items-center gap-1 text-[10px] text-zinc-500">
              <Info className="h-3 w-3" />
              {result.capped
                ? 'Capped at ₦2,000'
                : result.waivedFlat
                  ? '₦100 fee waived'
                  : '1.5% + ₦100 local'}
            </span>
          </div>

          <div className="rounded-xl border border-pay-500/30 bg-pay-500/[0.07] p-3.5">
            <span className="block font-mono text-[10px] uppercase tracking-wider text-pay-400">
              You receive (T+1)
            </span>
            <div className="mt-1 font-mono text-lg font-semibold text-white">
              {formatNgn(result.net)}
            </div>
            <span className="mt-0.5 block text-[10px] text-pay-400/80">
              Zero fake alerts
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
