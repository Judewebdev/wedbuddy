'use client'

import { useState, useEffect } from 'react'
import { formatNaira } from '@/lib/data'

export default function SavingsPlanner() {
  const [target,  setTarget]  = useState(7845000)
  const [months,  setMonths]  = useState(18)
  const [saved,   setSaved]   = useState(0)
  const [family,  setFamily]  = useState(0)

  /* Sync target when calculator updates */
  useEffect(() => {
    const handler = (e: Event) => {
      const amt = (e as CustomEvent<number>).detail
      setTarget(amt)
    }
    window.addEventListener('budgetUpdated', handler)
    return () => window.removeEventListener('budgetUpdated', handler)
  }, [])

  const remain  = Math.max(0, target - saved - family)
  const monthly = remain / Math.max(1, months)
  const pct     = target > 0 ? Math.min(100, Math.round((saved + family) / target * 100)) : 0

  const results = [
    { v: formatNaira(monthly),   l: 'Monthly Savings Needed' },
    { v: formatNaira(monthly/2), l: 'Each Partner / Month' },
    { v: formatNaira(remain),    l: 'Still to Save' },
    { v: `${pct}%`,              l: 'Secured So Far' },
  ]

  return (
    <section className="py-[clamp(4rem,9vw,7rem)] bg-navy-800" id="savings">
      <div className="max-w-[1080px] mx-auto px-5 md:px-10">

        {/* Header */}
        <div className="reveal mb-8">
          <div className="flex items-center gap-2 text-[0.7rem] font-bold tracking-[0.1em] uppercase text-gold-500 mb-3">
            <span className="block w-3.5 h-[1.5px] bg-gold-500 rounded" />
            Savings Planner
          </div>
          <h2 className="font-display font-bold text-white text-[clamp(1.6rem,4vw,2.6rem)] tracking-tight leading-[1.18] mb-2">
            How much do you save per month?
          </h2>
          <p className="text-white/55 text-[0.9rem] leading-[1.8] max-w-lg">
            Set your timeline and current savings. We&apos;ll tell you exactly what it takes to hit your budget on your wedding day.
          </p>
        </div>

        <div className="reveal bg-navy-700 border border-white/[0.06] rounded-2xl p-5 sm:p-8">

          {/* Inputs */}
          <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <SavField label="Target Budget" prefix="₦" type="number" value={target} onChange={setTarget} />
            <SavField label="Months Until Wedding" type="number" value={months} onChange={setMonths} min={1} />
            <SavField label="Already Saved" prefix="₦" type="number" value={saved} onChange={setSaved} />
            <SavField label="Family Contribution" prefix="₦" type="number" value={family} onChange={setFamily} />
          </div>

          {/* Results */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.06] rounded-xl overflow-hidden">
            {results.map(r => (
              <div key={r.l} className="bg-navy-600 px-4 py-5 text-center">
                <div className="font-display font-bold text-gold-400 text-[clamp(1.1rem,3vw,1.6rem)] leading-none mb-1.5">
                  {r.v}
                </div>
                <div className="text-[0.65rem] text-white/30 uppercase tracking-[0.06em]">{r.l}</div>
              </div>
            ))}
          </div>

          {/* Progress bar */}
          {pct > 0 && (
            <div className="mt-5">
              <div className="flex justify-between text-[0.72rem] text-white/35 mb-1.5">
                <span>Secured so far</span>
                <span>{pct}%</span>
              </div>
              <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${pct}%`,
                    background: 'linear-gradient(90deg, #C9943B, #F5CC6A)',
                  }}
                />
              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  )
}

function SavField({
  label, prefix, type, value, onChange, min,
}: {
  label: string
  prefix?: string
  type: string
  value: number
  onChange: (v: number) => void
  min?: number
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[0.7rem] font-bold tracking-[0.08em] uppercase text-white/30">{label}</label>
      <div className="relative">
        {prefix && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[0.82rem] font-bold text-gold-500 pointer-events-none">{prefix}</span>
        )}
        <input
          type={type}
          value={value || ''}
          min={min}
          onChange={e => onChange(parseFloat(e.target.value) || 0)}
          className={`
            w-full bg-navy-800 border border-white/[0.08] rounded-xl
            py-3 pr-3 text-[0.9rem] font-semibold text-white
            focus:outline-none focus:border-gold-500/50 transition-colors
            ${prefix ? 'pl-7' : 'pl-3'}
          `}
        />
      </div>
    </div>
  )
}
