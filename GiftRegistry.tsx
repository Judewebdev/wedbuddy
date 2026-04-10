'use client'

import { useState, useRef } from 'react'
import { formatNaira, type RegistryItem } from '@/lib/data'

const EMOJI_OPTIONS = ['🎁','🍳','🛏️','📺','🪑','🫙','🧴','💡','🖼️','🧺','🌸','💍','🥂','🎀']

export default function GiftRegistry() {
  const [bride,    setBride]    = useState('')
  const [groom,   setGroom]    = useState('')
  const [wDate,   setWDate]    = useState('')
  const [items,   setItems]    = useState<RegistryItem[]>([])
  const [toast,   setToast]    = useState('')

  /* form state */
  const [form, setForm] = useState({
    name: '', amount: '', description: '', emoji: '🎁', url: ''
  })

  const toastRef = useRef<ReturnType<typeof setTimeout>>()
  const showToast = (msg: string) => {
    setToast(msg)
    clearTimeout(toastRef.current)
    toastRef.current = setTimeout(() => setToast(''), 2000)
  }

  const coupleLabel = `${groom || 'Groom'} & ${bride || 'Bride'}'s Registry`
  const formattedDate = wDate
    ? new Date(wDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
    : null

  const totalValue   = items.reduce((a, i) => a + i.targetAmount, 0)
  const totalPledged = items.reduce((a, i) => a + (i.pledged ? i.targetAmount : 0), 0)
  const pct = totalValue > 0 ? Math.round(totalPledged / totalValue * 100) : 0

  const addItem = () => {
    if (!form.name.trim()) { showToast('Please enter an item name'); return }
    if (!parseFloat(form.amount)) { showToast('Please enter a target amount'); return }
    setItems(prev => [...prev, {
      id: `${Date.now()}`,
      name: form.name.trim(),
      targetAmount: parseFloat(form.amount),
      description: form.description.trim(),
      emoji: form.emoji,
      url: form.url.trim(),
      pledged: false,
    }])
    setForm({ name: '', amount: '', description: '', emoji: '🎁', url: '' })
    showToast('Item added to registry ✓')
  }

  const togglePledge = (id: string) => {
    setItems(prev => prev.map(i => {
      if (i.id !== id) return i
      const next = { ...i, pledged: !i.pledged }
      showToast(next.pledged ? 'Gift pledged! 🎉' : 'Pledge removed')
      return next
    }))
  }

  const removeItem = (id: string) => {
    setItems(prev => prev.filter(i => i.id !== id))
    showToast('Item removed')
  }

  return (
    <section className="py-[clamp(4rem,9vw,7rem)] bg-navy-800" id="registry">
      <div className="max-w-[1080px] mx-auto px-5 md:px-10">

        {/* Header */}
        <div className="reveal mb-8">
          <div className="flex items-center gap-2 text-[0.7rem] font-bold tracking-[0.1em] uppercase text-gold-500 mb-3">
            <span className="block w-3.5 h-[1.5px] bg-gold-500 rounded" />
            Gift Registry
          </div>
          <h2 className="font-display font-bold text-white text-[clamp(1.6rem,4vw,2.6rem)] tracking-tight leading-[1.18] mb-2">
            Let your loved ones give meaningfully.
          </h2>
          <p className="text-white/55 text-[0.9rem] leading-[1.8] max-w-lg">
            Build a personalised gift list. Add a direct product link so family and friends
            can buy exactly what you want — no guessing, no wrong sizes.
          </p>
        </div>

        <div className="reveal bg-navy-700 border border-white/[0.06] rounded-2xl overflow-hidden">

          {/* Live preview header */}
          <div className="relative px-5 sm:px-8 py-7 overflow-hidden"
            style={{ background: 'linear-gradient(160deg,#0f1c10 0%,#1a2e14 45%,#0d1626 100%)' }}
          >
            <div className="absolute right-6 top-1/2 -translate-y-1/2 text-6xl opacity-[0.07] pointer-events-none select-none">💍</div>
            <div className="font-display font-bold text-white text-[clamp(1.1rem,4vw,1.75rem)] tracking-tight mb-1">
              {coupleLabel}
            </div>
            {formattedDate && (
              <div className="text-[0.75rem] text-white/35 uppercase tracking-[0.06em] mb-4">
                Wedding Date: {formattedDate}
              </div>
            )}
            {/* Progress */}
            {items.length > 0 && (
              <div className="mt-3">
                <div className="flex justify-between text-[0.72rem] mb-1.5">
                  <span className="text-white/35">Registry Progress</span>
                  <span className="text-gold-400 font-semibold">{formatNaira(totalPledged)} of {formatNaira(totalValue)} pledged</span>
                </div>
                <div className="h-1.5 bg-white/[0.08] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${pct}%`, background: 'linear-gradient(90deg,#C9943B,#F5CC6A)' }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Couple details */}
          <div className="px-5 sm:px-8 py-5 border-b border-white/[0.06]">
            <div className="text-[0.7rem] font-bold tracking-[0.09em] uppercase text-white/30 mb-3">Couple Details</div>
            <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3">
              <RegInput placeholder="Bride's name"  value={bride}  onChange={setBride} />
              <RegInput placeholder="Groom's name"  value={groom}  onChange={setGroom} />
              <RegInput type="date" value={wDate} onChange={setWDate} />
              <RegInput placeholder="Note to guests (optional)" value="" onChange={() => {}} />
            </div>
          </div>

          {/* Add item form */}
          <div className="px-5 sm:px-8 py-5 border-b border-white/[0.06]">
            <div className="text-[0.7rem] font-bold tracking-[0.09em] uppercase text-white/30 mb-3">Add a Gift Item</div>

            <div className="bg-navy-800 border border-white/[0.06] rounded-xl p-4">

              {/* Row 1 */}
              <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_auto] gap-2 mb-2">
                <RegInput
                  placeholder="Item name (e.g. Blender, Mattress)"
                  value={form.name}
                  onChange={v => setForm(f => ({ ...f, name: v }))}
                  onEnter={addItem}
                />
                {/* Emoji picker */}
                <div className="relative">
                  <select
                    value={form.emoji}
                    onChange={e => setForm(f => ({ ...f, emoji: e.target.value }))}
                    className="appearance-none bg-navy-700 border border-white/[0.08] rounded-xl px-3 py-2.5 text-xl text-center cursor-pointer focus:outline-none focus:border-gold-500/50 w-14 h-full"
                  >
                    {EMOJI_OPTIONS.map(e => <option key={e} value={e}>{e}</option>)}
                  </select>
                </div>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gold-500 font-bold text-[0.82rem] pointer-events-none">₦</span>
                  <input
                    type="number"
                    placeholder="Amount"
                    value={form.amount}
                    onChange={e => setForm(f => ({ ...f, amount: e.target.value }))}
                    className="w-full pl-7 pr-3 py-2.5 bg-navy-700 border border-white/[0.08] rounded-xl text-white text-[0.88rem] font-semibold focus:outline-none focus:border-gold-500/50 transition-colors placeholder-white/25"
                  />
                </div>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3">
                <RegInput
                  placeholder="Short description (optional)"
                  value={form.description}
                  onChange={v => setForm(f => ({ ...f, description: v }))}
                />
                <RegInput
                  placeholder="🔗 Link to preferred product (Jumia, Amazon…)"
                  value={form.url}
                  onChange={v => setForm(f => ({ ...f, url: v }))}
                  type="url"
                />
              </div>

              <button
                onClick={addItem}
                className="bg-gold-500 text-navy-900 font-bold text-[0.85rem] px-5 py-2.5 rounded-xl hover:bg-gold-400 transition-colors"
              >
                Add to Registry →
              </button>
            </div>
          </div>

          {/* Item list */}
          <div className="px-5 sm:px-8 py-5">
            {items.length === 0 ? (
              <div className="text-center py-10 text-white/25 text-[0.85rem]">
                Your registry is empty. Add your first gift item above.
              </div>
            ) : (
              <div className="space-y-3">
                {items.map(item => (
                  <RegistryCard
                    key={item.id}
                    item={item}
                    onPledge={() => togglePledge(item.id)}
                    onRemove={() => removeItem(item.id)}
                  />
                ))}
              </div>
            )}

            {/* Totals */}
            {items.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-3 justify-between items-center p-4 bg-gold-500/[0.04] border border-gold-500/10 rounded-xl">
                <span className="text-[0.8rem] text-white/55">
                  Total Value: <strong className="text-gold-500">{formatNaira(totalValue)}</strong>
                </span>
                <span className="text-[0.8rem] text-white/55">
                  Pledged: <strong className="text-emerald-400">{formatNaira(totalPledged)}</strong>
                </span>
                <span className="text-[0.8rem] text-white/55">
                  Items: <strong className="text-white">{items.length}</strong>
                </span>
              </div>
            )}
          </div>

        </div>
      </div>

      {/* Toast */}
      <div className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-white text-navy-900 text-[0.8rem] font-semibold px-5 py-2.5 rounded-full shadow-xl transition-all duration-250 pointer-events-none whitespace-nowrap ${toast ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
        {toast}
      </div>
    </section>
  )
}

/* ── Registry item card ────────────────────────────────────── */
function RegistryCard({ item, onPledge, onRemove }: {
  item: RegistryItem
  onPledge: () => void
  onRemove: () => void
}) {
  return (
    <div className="flex items-center gap-3 p-3.5 border border-white/[0.06] rounded-xl bg-navy-800 hover:border-white/[0.1] transition-colors group">
      <div className="w-10 h-10 rounded-xl bg-gold-500/[0.07] border border-gold-500/10 flex items-center justify-center text-[1.1rem] flex-shrink-0">
        {item.emoji}
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-semibold text-white text-[0.85rem] truncate">{item.name}</div>
        <div className="text-white/30 text-[0.72rem] truncate">{item.description || 'No description'}</div>
        {/* Product link */}
        {item.url && (
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-gold-500 text-[0.7rem] font-medium hover:text-gold-400 transition-colors mt-0.5"
          >
            <svg viewBox="0 0 24 24" className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
              <polyline points="15 3 21 3 21 9"/>
              <line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
            View preferred item
          </a>
        )}
      </div>
      <div className="font-display font-semibold text-gold-500 text-[0.85rem] flex-shrink-0 hidden xs:block">
        {formatNaira(item.targetAmount)}
      </div>
      <button
        onClick={onPledge}
        className={`px-3 py-1.5 rounded-full border text-[0.75rem] font-semibold flex-shrink-0 transition-all duration-200 ${
          item.pledged
            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
            : 'border-white/[0.12] text-white/55 hover:bg-gold-500 hover:text-navy-900 hover:border-gold-500'
        }`}
      >
        {item.pledged ? '✓ Pledged' : 'Pledge'}
      </button>
      <button
        onClick={onRemove}
        className="w-7 h-7 rounded-full text-white/20 hover:bg-red-500/15 hover:text-red-400 text-[0.72rem] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all flex-shrink-0"
      >
        ✕
      </button>
    </div>
  )
}

/* ── Shared input ───────────────────────────────────────────── */
function RegInput({
  placeholder, value, onChange, type = 'text', onEnter,
}: {
  placeholder?: string
  value: string
  onChange: (v: string) => void
  type?: string
  onEnter?: () => void
}) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={e => onChange(e.target.value)}
      onKeyDown={e => { if (e.key === 'Enter' && onEnter) onEnter() }}
      className="w-full bg-navy-700 border border-white/[0.08] rounded-xl px-3.5 py-2.5 text-[0.87rem] text-white placeholder-white/25 focus:outline-none focus:border-gold-500/50 transition-colors"
    />
  )
}
