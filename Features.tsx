'use client'

import { useEffect, useRef } from 'react'

const features = [
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="2" width="16" height="20" rx="2"/>
        <line x1="8" y1="10" x2="16" y2="10"/>
        <line x1="8" y1="14" x2="13" y2="14"/>
      </svg>
    ),
    name: 'Smart Budget Calculator',
    desc: 'Full itemised budget by plan type and guest count. Grand total updates the instant you make a selection.',
    live: true,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
      </svg>
    ),
    name: 'Edit Every Line Item',
    desc: 'Toggle any item on or off. Edit prices to match real vendor quotes. Add custom items. Your budget, your rules.',
    live: true,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 1 0 0 7h5a3.5 3.5 0 1 1 0 7H6"/>
      </svg>
    ),
    name: 'Savings Goal Planner',
    desc: 'Set your wedding date. See the exact monthly savings you and your partner need to hit your budget on time.',
    live: true,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 12v10H4V12"/><path d="M22 7H2v5h20V7z"/>
        <path d="M12 22V7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/>
        <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>
      </svg>
    ),
    name: 'Gift Registry with Links',
    desc: 'Build a personalised gift list. Add a direct product link for each item so loved ones can buy exactly what you want.',
    live: true,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="20" x2="18" y2="10"/>
        <line x1="12" y1="20" x2="12" y2="4"/>
        <line x1="6" y1="20" x2="6" y2="14"/>
      </svg>
    ),
    name: 'Full Plan Comparison',
    desc: 'All 7 wedding plans side by side — totals, per-head costs, and savings vs baseline. Decide with full clarity.',
    live: true,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 8v4l3 3"/>
      </svg>
    ),
    name: 'Tradition-Aware',
    desc: 'Covers Yoruba, Igbo, Hausa, Edo, Ijaw and more. Traditional costs documented clearly — with honest caveats.',
    live: true,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/>
        <polyline points="16,6 12,2 8,6"/><line x1="12" y1="2" x2="12" y2="15"/>
      </svg>
    ),
    name: 'WhatsApp Budget Share',
    desc: 'Share your full budget breakdown with your partner or parents in one tap — no screenshots, no confusion.',
    live: false,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
        <polyline points="9,11 12,14 22,4"/>
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
      </svg>
    ),
    name: 'Vendor Tracker',
    desc: 'Track which vendors are booked, pending, or paid across every category. Never miss a deposit deadline.',
    live: false,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3"/>
        <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/>
      </svg>
    ),
    name: 'Wedding Type Quiz',
    desc: 'Three questions → your ideal plan. Know exactly which path fits your situation before you commit.',
    live: false,
  },
]

export default function Features() {
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cards = gridRef.current?.querySelectorAll('.feat-card')
    if (!cards) return
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.08 }
    )
    cards.forEach(c => io.observe(c))
    return () => io.disconnect()
  }, [])

  return (
    <section className="py-[clamp(4rem,9vw,7rem)] bg-navy-800" id="features">
      <div className="max-w-[1080px] mx-auto px-5 md:px-10">

        {/* Header */}
        <div className="reveal mb-[clamp(2rem,4vw,3rem)]">
          <div className="flex items-center gap-2 text-[0.7rem] font-bold tracking-[0.1em] uppercase text-gold-500 mb-3">
            <span className="block w-3.5 h-[1.5px] bg-gold-500 rounded" />
            Everything you need
          </div>
          <h2 className="font-display font-bold text-white text-[clamp(1.6rem,4vw,2.6rem)] tracking-tight leading-[1.18] mb-2">
            Built for Nigerian weddings.<br />Every tradition. Every budget.
          </h2>
          <p className="text-white/55 text-[0.9rem] leading-[1.8] max-w-lg">
            No spreadsheets. No guessing. Everything a couple needs to plan confidently from day one.
          </p>
        </div>

        {/* Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.06] border border-white/[0.06] rounded-2xl overflow-hidden"
        >
          {features.map(f => (
            <div
              key={f.name}
              className="feat-card reveal bg-navy-800 p-6 transition-colors duration-200 hover:bg-navy-700 group"
            >
              <div className="w-10 h-10 rounded-xl border border-white/[0.06] bg-white/[0.03] flex items-center justify-center mb-4 text-gold-500 transition-all duration-200 group-hover:border-gold-500/30 group-hover:bg-gold-500/10">
                {f.icon}
              </div>
              <div className="font-display font-semibold text-white text-[0.9rem] mb-1.5">{f.name}</div>
              <div className="text-white/55 text-[0.79rem] leading-[1.7] mb-3">{f.desc}</div>
              <span className={`inline-block text-[0.65rem] font-bold tracking-[0.06em] uppercase px-2 py-0.5 rounded ${
                f.live
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                  : 'bg-white/[0.03] text-white/30 border border-white/[0.06]'
              }`}>
                {f.live ? 'Live Now' : 'Coming Soon'}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
