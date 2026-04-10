export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-svh flex items-center pt-16 pb-16 overflow-hidden"
    >
      {/* Ambient orbs */}
      <div className="absolute -top-[15%] -left-[10%] w-[min(640px,90vw)] h-[min(640px,90vw)] rounded-full bg-gold-500/[0.07] blur-[90px] pointer-events-none" />
      <div className="absolute top-[15%] -right-[15%] w-[min(500px,80vw)] h-[min(500px,80vw)] rounded-full bg-navy-600/80 blur-[90px] pointer-events-none" />
      <div className="absolute -bottom-[10%] left-[35%] w-[min(360px,60vw)] h-[min(360px,60vw)] rounded-full bg-gold-500/[0.04] blur-[80px] pointer-events-none" />

      {/* Dot grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.07) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage: 'radial-gradient(ellipse 65% 60% at 50% 40%, black, transparent)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1080px] mx-auto px-5 md:px-10">
        <div className="max-w-[680px] mx-auto text-center">

          {/* Badge */}
          <div className="animate-fade-up inline-flex items-center gap-2 border border-gold-500/20 bg-gold-500/[0.06] rounded-full px-3.5 py-1.5 mb-7">
            <span className="w-1.5 h-1.5 rounded-full bg-gold-500 animate-pulse-dot" />
            <span className="text-[0.7rem] font-semibold tracking-[0.07em] uppercase text-gold-400">
              Nigeria&apos;s #1 Wedding Budget Tool · 2026
            </span>
          </div>

          {/* Headline */}
          <h1 className="animate-fade-up delay-1 font-display font-extrabold text-white leading-[1.09] tracking-[-0.04em] text-[clamp(2.2rem,6.5vw,4.5rem)] mb-5">
            Plan your wedding.{' '}
            <span className="block gold-shimmer">Know every number.</span>
          </h1>

          {/* Description */}
          <p className="animate-fade-up delay-2 text-white/55 leading-[1.78] text-[clamp(0.9rem,2vw,1.05rem)] max-w-[500px] mx-auto mb-8">
            Most Nigerian couples are flying blind when they start planning.
            WedBuddy gives you a full itemised budget — by guest count, ceremony type,
            and every single line item — before you spend a single naira.
          </p>

          {/* CTAs */}
          <div className="animate-fade-up delay-3 flex flex-wrap justify-center gap-3">
            <a
              href="#calculator"
              className="inline-flex items-center gap-1.5 px-6 py-3 rounded-lg font-semibold text-[0.9rem]
                bg-gold-500 text-navy-900 transition-all duration-200
                hover:-translate-y-0.5 hover:bg-gold-400 hover:shadow-[0_6px_24px_rgba(228,184,77,.3)]"
            >
              Build My Budget Free →
            </a>
            <a
              href="#compare"
              className="inline-flex items-center gap-1.5 px-6 py-3 rounded-lg font-semibold text-[0.9rem]
                text-white/80 border border-white/[0.14] bg-transparent
                transition-all duration-200 hover:bg-white/[0.06] hover:border-white/25"
            >
              Compare All Plans
            </a>
          </div>

          {/* Trust stats */}
          <div className="animate-fade-up delay-4 flex justify-center flex-wrap gap-x-[clamp(1.5rem,4vw,3.5rem)] gap-y-4 mt-14 pt-10 border-t border-white/[0.07]">
            {[
              { n: '7',    l: 'Wedding Plans' },
              { n: '5',    l: 'Guest Tiers' },
              { n: '₦3.9M', l: 'Starts From' },
              { n: '30+',  l: 'Line Items' },
            ].map(s => (
              <div key={s.l} className="text-center">
                <div className="font-display font-bold text-white text-[clamp(1.7rem,3.5vw,2.4rem)] leading-none">
                  <span className="text-gold-400">{s.n}</span>
                </div>
                <div className="text-[0.68rem] font-medium text-white/30 uppercase tracking-[0.07em] mt-1.5">
                  {s.l}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
