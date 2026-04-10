'use client'

import { useState, useEffect } from 'react'

const links = [
  { href: '#calculator', label: 'Calculator' },
  { href: '#savings',    label: 'Savings' },
  { href: '#compare',   label: 'Compare' },
  { href: '#registry',  label: 'Registry' },
  { href: '#founders',  label: 'About' },
]

export default function Nav() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)
  const [active,   setActive]     = useState('')

  /* Scroll → frosted nav */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* Active section highlight */
  useEffect(() => {
    const sections = document.querySelectorAll('section[id]')
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id) }),
      { threshold: 0.35 }
    )
    sections.forEach(s => io.observe(s))
    return () => io.disconnect()
  }, [])

  /* Lock body scroll when mobile menu open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      {/* ── Main navbar ───────────────────────────────── */}
      <nav
        className={`
          fixed top-0 left-0 right-0 z-50 h-16
          transition-all duration-300
          ${scrolled
            ? 'bg-navy-800/90 backdrop-blur-xl border-b border-white/[0.07] shadow-2xl'
            : 'bg-transparent border-b border-transparent'
          }
        `}
        style={{ '--nav-h': '64px' } as React.CSSProperties}
      >
        <div className="max-w-[1080px] mx-auto h-full flex items-center gap-6 px-5 md:px-10">

          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 flex-shrink-0 mr-auto group">
            <LogoMark />
            <span className="font-display font-bold text-[1.05rem] tracking-tight text-white leading-none">
              Wed<span className="text-gold-500">buddy</span>
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {links.map(l => (
              <a
                key={l.href}
                href={l.href}
                className={`
                  text-[0.82rem] font-medium px-3 py-2 rounded-md transition-colors duration-150
                  ${active === l.href.slice(1)
                    ? 'text-white bg-white/[0.06]'
                    : 'text-white/55 hover:text-white hover:bg-white/[0.05]'
                  }
                `}
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <a
            href="#calculator"
            className="hidden md:inline-flex items-center gap-1.5 text-[0.82rem] font-bold
              bg-gold-500 text-navy-900 px-4 py-2 rounded-lg flex-shrink-0
              transition-all duration-150 hover:-translate-y-px hover:bg-gold-400
              hover:shadow-[0_4px_20px_rgba(228,184,77,.3)]"
          >
            Start Planning
            <span className="text-[0.7rem] transition-transform group-hover:translate-x-1">→</span>
          </a>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Toggle navigation"
            className={`
              md:hidden flex flex-col justify-center items-center gap-[5px]
              w-10 h-10 rounded-lg border transition-colors duration-150
              ${menuOpen
                ? 'border-gold-500/40 bg-gold-500/08'
                : 'border-white/10 bg-transparent hover:bg-white/[0.05]'
              }
            `}
          >
            <span className={`block w-4 h-[1.5px] bg-white/80 rounded-full transition-transform duration-300 ${menuOpen ? 'translate-y-[6.5px] rotate-45' : ''}`} />
            <span className={`block w-4 h-[1.5px] bg-white/80 rounded-full transition-all  duration-200 ${menuOpen ? 'opacity-0 scale-x-0' : ''}`} />
            <span className={`block w-4 h-[1.5px] bg-white/80 rounded-full transition-transform duration-300 ${menuOpen ? '-translate-y-[6.5px] -rotate-45' : ''}`} />
          </button>

        </div>
      </nav>

      {/* ── Mobile slide-down menu ─────────────────────── */}
      <div
        className={`
          md:hidden fixed top-16 left-0 right-0 z-40
          bg-navy-800/97 backdrop-blur-2xl
          border-b border-white/[0.07]
          transition-all duration-300 ease-in-out overflow-hidden
          ${menuOpen ? 'max-h-[480px] opacity-100' : 'max-h-0 opacity-0'}
        `}
      >
        <div className="px-5 py-2">
          {links.map(l => (
            <a
              key={l.href}
              href={l.href}
              onClick={closeMenu}
              className="flex items-center justify-between py-3.5 border-b border-white/[0.06]
                text-[0.9rem] font-medium text-white/55 hover:text-white transition-colors"
            >
              {l.label}
              <span className="text-[0.72rem] text-white/25">→</span>
            </a>
          ))}
          <a
            href="#calculator"
            onClick={closeMenu}
            className="block mt-3 mb-2 text-center py-3.5 rounded-xl font-bold text-[0.9rem]
              bg-gold-500 text-navy-900 hover:bg-gold-400 transition-colors"
          >
            Start Planning Free →
          </a>
        </div>
      </div>

      {/* Backdrop */}
      {menuOpen && (
        <div
          className="md:hidden fixed inset-0 z-30 bg-black/40 top-16"
          onClick={closeMenu}
        />
      )}
    </>
  )
}

function LogoMark() {
  return (
    <div className="relative w-7 h-[18px] flex-shrink-0">
      <div className="absolute top-[2px] left-0 w-[15px] h-[15px] rounded-full border-[2.5px] border-gold-500" />
      <div className="absolute top-[2px] left-[9px] w-[15px] h-[15px] rounded-full border-[2.5px] border-gold-400 opacity-60" />
    </div>
  )
}
