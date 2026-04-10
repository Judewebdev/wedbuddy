'use client'

import { useState, useCallback, useEffect, useRef } from 'react'
import {
  buildWhiteCategories,
  TCT_CATEGORIES,
  TT_CATEGORIES,
  formatNaira,
  sumActive,
  type BudgetCategory,
  type BudgetItem,
  type PlanType,
  type GuestCount,
} from '@/lib/data'

const GUEST_COUNTS: GuestCount[] = [100, 150, 200, 250, 300]

const PLANS = [
  { id: 'white' as PlanType, icon: '💒', name: 'Full White Wedding',         desc: 'Traditional intro + white ceremony + full reception',          save: 'Most complete experience' },
  { id: 'tct'   as PlanType, icon: '🤝', name: 'Trad + Court + Thanksgiving', desc: 'Traditional + registry wedding + church thanksgiving service', save: 'Save ~46% vs white wedding' },
  { id: 'tt'    as PlanType, icon: '🌿', name: 'Trad + Thanksgiving Only',    desc: 'Traditional ceremony + church thanksgiving service',           save: 'Most affordable complete plan' },
]

function deepClone(cats: BudgetCategory[]): BudgetCategory[] {
  return cats.map(c => ({ ...c, items: c.items.map(i => ({ ...i })) }))
}

export default function Calculator() {
  const [plan,   setPlan]   = useState<PlanType>('white')
  const [guests, setGuests] = useState<GuestCount>(200)
  const [state,  setState]  = useState({
    white: {
      100: deepClone(buildWhiteCategories(100)),
      150: deepClone(buildWhiteCategories(150)),
      200: deepClone(buildWhiteCategories(200)),
      250: deepClone(buildWhiteCategories(250)),
      300: deepClone(buildWhiteCategories(300)),
    } as Record<number, BudgetCategory[]>,
    tct: deepClone(TCT_CATEGORIES),
    tt:  deepClone(TT_CATEGORIES),
  })

  const [openCats, setOpenCats] = useState<Set<number>>(new Set([0]))
  const [toast, setToast] = useState('')
  const toastRef = useRef<ReturnType<typeof setTimeout>>()

  const showToast = (msg: string) => {
    setToast(msg)
    clearTimeout(toastRef.current)
    toastRef.current = setTimeout(() => setToast(''), 2200)
  }

  const getCats = useCallback((): BudgetCategory[] => {
    if (plan === 'white') return state.white[guests]
    if (plan === 'tct')   return state.tct
    return state.tt
  }, [plan, guests, state])

  const updateState = (cats: BudgetCategory[]) => {
    setState(prev => {
      if (plan === 'white') return { ...prev, white: { ...prev.white, [guests]: cats } }
      if (plan === 'tct')   return { ...prev, tct: cats }
      return { ...prev, tt: cats }
    })
  }

  const toggleItem = (ci: number, ii: number) => {
    const cats = deepClone(getCats())
    cats[ci].items[ii].active = !cats[ci].items[ii].active
    updateState(cats)
  }

  const editPrice = (ci: number, ii: number, val: string) => {
    const cats = deepClone(getCats())
    cats[ci].items[ii].price = parseFloat(val) || 0
    updateState(cats)
  }

  const deleteItem = (ci: number, ii: number) => {
    const cats = deepClone(getCats())
    cats[ci].items.splice(ii, 1)
    updateState(cats)
    showToast('Item removed')
  }

  const addItem = (ci: number, name: string, price: number) => {
    if (!name.trim()) { showToast('Enter an item name'); return }
    const cats = deepClone(getCats())
    cats[ci].items.push({ name: name.trim(), price, active: true })
    updateState(cats)
    showToast('Item added ✓')
  }

  const toggleCat = (i: number) => {
    setOpenCats(prev => {
      const next = new Set(prev)
      next.has(i) ? next.delete(i) : next.add(i)
      return next
    })
  }

  const cats  = getCats()
  const grand = cats.reduce((a, c) => a + sumActive(c.items), 0)
  const foodCat = cats.find(c => c.name.startsWith('Food') || c.name.startsWith('Traditional'))
  const foodPct = foodCat && grand > 0 ? Math.round(sumActive(foodCat.items) / grand * 100) : 0

  /* sync savings target */
  useEffect(() => {
    const el = document.getElementById('savings-target') as HTMLInputElement
    if (el) el.value = String(grand)
    window.dispatchEvent(new CustomEvent('budgetUpdated', { detail: grand }))
  }, [grand])

  return (
    <section className="py-[clamp(4rem,9vw,7rem)] bg-navy-900" id="calculator">
      <div className="max-w-[1080px] mx-auto px-5 md:px-10">

        {/* Header */}
        <div className="reveal mb-8">
          <div className="flex items-center gap-2 text-[0.7rem] font-bold tracking-[0.1em] uppercase text-gold-500 mb-3">
            <span className="block w-3.5 h-[1.5px] bg-gold-500 rounded" />
            The Calculator
          </div>
          <h2 className="font-display font-bold text-white text-[clamp(1.6rem,4vw,2.6rem)] tracking-tight leading-[1.18] mb-2">
            What will your wedding cost?
          </h2>
          <p className="text-white/55 text-[0.9rem] leading-[1.8] max-w-lg">
            Choose your plan and guest count. Toggle items, edit prices, add custom items. Grand total updates instantly.
          </p>
        </div>

        {/* Step 1 — Plan */}
        <div className="reveal mb-4">
          <div className="text-[0.7rem] font-bold tracking-[0.09em] uppercase text-white/30 mb-3">
            Step 1 — Wedding type
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {PLANS.map(p => (
              <button
                key={p.id}
                onClick={() => setPlan(p.id)}
                className={`
                  relative text-left p-4 rounded-xl border transition-all duration-200
                  ${plan === p.id
                    ? 'border-gold-500 bg-gold-500/[0.06]'
                    : 'border-white/[0.06] bg-navy-800 hover:border-white/[0.12]'
                  }
                `}
              >
                {plan === p.id && (
                  <span className="absolute top-3 right-3 w-5 h-5 rounded-full bg-gold-500 flex items-center justify-center text-navy-900 text-[0.65rem] font-bold">✓</span>
                )}
                <div className="text-[1.3rem] mb-1.5">{p.icon}</div>
                <div className="font-display font-semibold text-white text-[0.88rem] mb-1">{p.name}</div>
                <div className="text-white/55 text-[0.75rem] leading-[1.5] mb-2">{p.desc}</div>
                <div className="text-gold-500 text-[0.7rem] font-semibold">{p.save}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Step 2 — Guests (white only) */}
        {plan === 'white' && (
          <div className="reveal mb-5 p-4 rounded-xl border border-white/[0.06] bg-navy-800 flex flex-wrap gap-2 items-center">
            <span className="text-[0.7rem] font-bold tracking-[0.09em] uppercase text-white/30 w-full mb-1">
              Step 2 — Guest count
            </span>
            {GUEST_COUNTS.map(g => (
              <button
                key={g}
                onClick={() => setGuests(g)}
                className={`
                  px-4 py-2 rounded-full text-[0.84rem] font-semibold border transition-all duration-150
                  ${guests === g
                    ? 'bg-gold-500 border-gold-500 text-navy-900'
                    : 'border-white/[0.12] text-white/55 hover:border-white/30 hover:text-white/80'
                  }
                `}
              >
                {g}{g === 200 ? ' ★' : ''}
              </button>
            ))}
          </div>
        )}

        {/* Budget result card */}
        <div className="reveal bg-navy-800 border border-white/[0.06] rounded-2xl overflow-hidden shadow-2xl">

          {/* Header strip */}
          <div className="bg-gradient-to-br from-navy-700 to-navy-600 p-5 sm:p-6 flex flex-wrap gap-4 items-end justify-between border-b border-white/[0.06]">
            <div>
              <div className="text-[0.68rem] font-bold tracking-[0.1em] uppercase text-white/30 mb-1.5">Estimated Total Budget</div>
              <div className="font-display font-extrabold text-[clamp(2rem,6vw,3.2rem)] leading-none gold-shimmer">
                {formatNaira(grand)}
              </div>
              <div className="text-[0.78rem] text-white/30 mt-1.5">
                {plan === 'white' ? `Full White Wedding · ${guests} Guests`
                  : plan === 'tct' ? 'Traditional + Court + Thanksgiving'
                  : 'Traditional + Thanksgiving Only'}
              </div>
            </div>
            <div className="flex gap-2 flex-wrap">
              {[
                { v: plan === 'white' ? formatNaira(Math.round(grand / guests)) : `${cats.length} types`, l: plan === 'white' ? 'Per Guest' : 'Categories' },
                { v: cats.length,                                                                           l: 'Categories' },
                { v: `${foodPct}%`,                                                                        l: plan === 'white' ? 'Food Share' : 'Ceremony Share' },
              ].slice(0, 3).map(m => (
                <div key={m.l} className="text-center px-3 py-2.5 bg-white/[0.04] border border-white/[0.06] rounded-xl min-w-[76px]">
                  <div className="font-display font-semibold text-white text-[0.95rem]">{m.v}</div>
                  <div className="text-[0.62rem] text-white/30 uppercase tracking-[0.05em] mt-0.5">{m.l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div className="p-3 space-y-2">
            {cats.map((cat, ci) => (
              <CategoryBlock
                key={cat.name}
                cat={cat}
                ci={ci}
                grand={grand}
                isOpen={openCats.has(ci)}
                onToggle={() => toggleCat(ci)}
                onToggleItem={(ii) => toggleItem(ci, ii)}
                onEditPrice={(ii, v) => editPrice(ci, ii, v)}
                onDelete={(ii) => deleteItem(ci, ii)}
                onAdd={(name, price) => addItem(ci, name, price)}
              />
            ))}
          </div>

        </div>

        <p className="text-white/30 text-[0.73rem] leading-relaxed mt-3">
          💡 Tap any category to expand. Toggle items on/off or edit prices to match your real vendor quotes.
        </p>

      </div>

      {/* Toast */}
      <div className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-white text-navy-900 text-[0.8rem] font-semibold px-5 py-2.5 rounded-full shadow-xl transition-all duration-250 pointer-events-none whitespace-nowrap ${toast ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
        {toast}
      </div>
    </section>
  )
}

/* ── Category Block ─────────────────────────────────────────── */
interface CatProps {
  cat: BudgetCategory
  ci: number
  grand: number
  isOpen: boolean
  onToggle: () => void
  onToggleItem: (ii: number) => void
  onEditPrice: (ii: number, v: string) => void
  onDelete: (ii: number) => void
  onAdd: (name: string, price: number) => void
}

function CategoryBlock({ cat, ci, grand, isOpen, onToggle, onToggleItem, onEditPrice, onDelete, onAdd }: CatProps) {
  const [newName, setNewName]   = useState('')
  const [newPrice, setNewPrice] = useState('')
  const catTotal = sumActive(cat.items)
  const pct = grand > 0 ? Math.round(catTotal / grand * 100) : 0
  const activeCount = cat.items.filter(i => i.active).length

  return (
    <div className={`rounded-xl border transition-colors duration-200 overflow-hidden ${isOpen ? 'border-white/[0.1]' : 'border-white/[0.06] hover:border-white/[0.09]'}`}>

      {/* Header */}
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-2.5 sm:gap-3 p-3.5 sm:p-4 text-left hover:bg-white/[0.02] transition-colors"
      >
        <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: cat.color }} />
        <div className="flex-1 min-w-0">
          <div className="font-display font-semibold text-white text-[0.84rem] truncate">{cat.name}</div>
          <div className="text-white/30 text-[0.7rem] mt-0.5">{activeCount} of {cat.items.length} items active</div>
        </div>
        {/* Inline progress bar — hidden on xs */}
        <div className="hidden sm:block w-12 h-[2px] bg-white/[0.06] rounded-full overflow-hidden flex-shrink-0">
          <div className="h-full rounded-full transition-all duration-700" style={{ width: `${pct}%`, background: cat.color }} />
        </div>
        <div className="font-display font-semibold text-gold-500 text-[0.84rem] flex-shrink-0 min-w-[80px] text-right">
          {formatNaira(catTotal)}
        </div>
        <span className={`text-white/30 text-[0.6rem] flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>▼</span>
      </button>

      {/* Body */}
      {isOpen && (
        <div className="border-t border-white/[0.05]">
          <div className="px-3 sm:px-4 py-2 space-y-0.5">
            {cat.items.map((item, ii) => (
              <ItemRow
                key={`${item.name}-${ii}`}
                item={item}
                onToggle={() => onToggleItem(ii)}
                onEdit={v => onEditPrice(ii, v)}
                onDelete={() => onDelete(ii)}
              />
            ))}
          </div>

          {/* Add custom item */}
          <div className="border-t border-white/[0.04] px-3 sm:px-4 py-3">
            <div className="flex gap-2">
              <input
                value={newName}
                onChange={e => setNewName(e.target.value)}
                placeholder="Add custom item…"
                className="flex-1 min-w-0 bg-white/[0.03] border border-white/[0.06] rounded-lg px-3 py-2 text-[0.78rem] text-white placeholder-white/25 focus:outline-none focus:border-gold-500/50 transition-colors"
                onKeyDown={e => { if (e.key === 'Enter') { onAdd(newName, parseFloat(newPrice)||0); setNewName(''); setNewPrice('') } }}
              />
              <input
                type="number"
                value={newPrice}
                onChange={e => setNewPrice(e.target.value)}
                placeholder="Price"
                className="w-24 sm:w-28 bg-white/[0.03] border border-white/[0.06] rounded-lg px-3 py-2 text-[0.78rem] text-white placeholder-white/25 focus:outline-none focus:border-gold-500/50 transition-colors text-right"
              />
              <button
                onClick={() => { onAdd(newName, parseFloat(newPrice)||0); setNewName(''); setNewPrice('') }}
                className="px-3 py-2 bg-gold-500 text-navy-900 rounded-lg text-[0.78rem] font-bold hover:bg-gold-400 transition-colors flex-shrink-0"
              >
                + Add
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

/* ── Item Row ───────────────────────────────────────────────── */
function ItemRow({ item, onToggle, onEdit, onDelete }: {
  item: BudgetItem
  onToggle: () => void
  onEdit: (v: string) => void
  onDelete: () => void
}) {
  return (
    <div className={`flex items-center gap-2 py-1.5 px-1 rounded-lg hover:bg-white/[0.02] transition-colors group ${!item.active ? 'opacity-30' : ''}`}>
      {/* Checkbox */}
      <button
        onClick={onToggle}
        className={`w-4 h-4 rounded-[4px] border flex-shrink-0 flex items-center justify-center transition-all duration-150 ${
          item.active ? 'bg-gold-500 border-gold-500' : 'border-white/30 bg-transparent'
        }`}
      >
        {item.active && <span className="block w-2 h-1.5 border-l-[2px] border-b-[2px] border-navy-900 -rotate-45 translate-y-[-1px]" />}
      </button>

      {/* Name */}
      <span className="flex-1 min-w-0 text-white/80 text-[0.79rem] truncate">{item.name}</span>

      {/* Price input */}
      <div className="flex items-center gap-1 flex-shrink-0">
        <span className="text-white/30 text-[0.7rem] font-semibold">₦</span>
        <input
          type="number"
          defaultValue={item.price}
          disabled={!item.active}
          onBlur={e => onEdit(e.target.value)}
          onFocus={e => e.target.select()}
          className="w-[76px] sm:w-[86px] text-right text-[0.79rem] font-semibold text-white bg-white/[0.03] border border-white/[0.06] rounded-lg px-2 py-1.5 focus:outline-none focus:border-gold-500/50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        />
      </div>

      {/* Delete */}
      <button
        onClick={onDelete}
        className="w-5 h-5 rounded-full text-white/25 hover:bg-red-500/15 hover:text-red-400 text-[0.7rem] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all flex-shrink-0"
      >
        ✕
      </button>
    </div>
  )
}
