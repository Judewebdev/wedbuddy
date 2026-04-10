const FooterIcon = ({ d, title }: { d: string; title: string }) => (
  <a
    href="#"
    aria-label={title}
    className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-white/30
      hover:border-gold-500/40 hover:text-gold-500 hover:bg-gold-500/[0.06] transition-all duration-200"
  >
    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  </a>
)

export default function Footer() {
  const year = 2026

  return (
    <footer className="bg-navy-900 border-t border-white/[0.06] pt-12 sm:pt-16">
      <div className="max-w-[1080px] mx-auto px-5 md:px-10">

        {/* 4-column grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 pb-12 border-b border-white/[0.06]">

          {/* Column 1: Brand */}
          <div className="col-span-2 md:col-span-1">
            {/* Logo */}
            <a href="#home" className="inline-flex items-center gap-2 mb-3 group">
              <div className="relative w-7 h-[18px] flex-shrink-0">
                <div className="absolute top-[2px] left-0 w-[14px] h-[14px] rounded-full border-2 border-gold-500" />
                <div className="absolute top-[2px] left-[8px] w-[14px] h-[14px] rounded-full border-2 border-gold-400 opacity-55" />
              </div>
              <span className="font-display font-bold text-[1rem] tracking-tight text-white leading-none">
                Wed<span className="text-gold-500">buddy</span>
              </span>
            </a>
            <p className="text-[0.82rem] text-white/30 leading-[1.7] max-w-[210px] mb-5">
              Nigeria&apos;s smartest wedding budget tool. Plan confidently. Know every number before you spend a naira.
            </p>
            {/* Social icons */}
            <div className="flex gap-2">
              <FooterIcon title="Instagram" d="M17.5 6.5h.01M2 7a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7zm10 5a4 4 0 1 1-8 0 4 4 0 0 1 8 0z" />
              <FooterIcon title="Twitter/X" d="M4 4l16 16M4 20L20 4" />
              <FooterIcon title="LinkedIn" d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4V9h4v2a6 6 0 0 1 6-3zM2 9h4v12H2V9zm2-6a2 2 0 1 1 0 4 2 2 0 0 1 0-4z" />
              <FooterIcon title="WhatsApp" d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </div>
          </div>

          {/* Column 2: Tools */}
          <div>
            <div className="text-[0.68rem] font-bold tracking-[0.1em] uppercase text-white/30 mb-4">Tools</div>
            <div className="flex flex-col gap-2.5">
              {[
                { href: '#calculator', label: 'Budget Calculator' },
                { href: '#savings',    label: 'Savings Planner' },
                { href: '#compare',   label: 'Compare Plans' },
                { href: '#registry',  label: 'Gift Registry' },
              ].map(l => (
                <a key={l.href} href={l.href} className="text-[0.82rem] text-white/45 hover:text-white transition-colors w-fit">
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          {/* Column 3: Plans */}
          <div>
            <div className="text-[0.68rem] font-bold tracking-[0.1em] uppercase text-white/30 mb-4">Wedding Plans</div>
            <div className="flex flex-col gap-2.5">
              {[
                { href: '#calculator', label: 'Full White Wedding' },
                { href: '#calculator', label: 'Trad + Court + Thanksgiving' },
                { href: '#calculator', label: 'Trad + Thanksgiving Only' },
                { href: '#compare',    label: 'Compare All 7 Plans →' },
              ].map(l => (
                <a key={l.label} href={l.href} className="text-[0.82rem] text-white/45 hover:text-white transition-colors w-fit">
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          {/* Column 4: Company */}
          <div>
            <div className="text-[0.68rem] font-bold tracking-[0.1em] uppercase text-white/30 mb-4">Company</div>
            <div className="flex flex-col gap-2.5">
              {[
                { href: '#founders',            label: 'About the Founders' },
                { href: 'https://judeiria.com', label: 'judeiria.com ↗', ext: true },
                { href: 'mailto:hello@wedbuddy.ng', label: 'Contact Us' },
              ].map(l => (
                <a
                  key={l.label}
                  href={l.href}
                  target={l.ext ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="text-[0.82rem] text-white/45 hover:text-white transition-colors w-fit"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 py-5">
          <p className="text-[0.73rem] text-white/25 leading-relaxed">
            © {year} WedBuddy. Built by{' '}
            <a href="https://judeiria.com" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-gold-500 transition-colors">
              Jude Iria
            </a>
            {' '}&amp; Rebecca Davies · Nigeria.{' '}
            All prices are estimates for planning purposes only.
          </p>
          <div className="flex gap-4">
            {['Privacy', 'Terms', 'Disclaimer'].map(l => (
              <a key={l} href="#" className="text-[0.73rem] text-white/25 hover:text-white/60 transition-colors">
                {l}
              </a>
            ))}
          </div>
        </div>

      </div>
    </footer>
  )
}
