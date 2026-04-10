import { COMPARE_ROWS, formatNaira } from '@/lib/data'

export default function CompareTable() {
  return (
    <section className="py-[clamp(4rem,9vw,7rem)] bg-navy-900" id="compare">
      <div className="max-w-[1080px] mx-auto px-5 md:px-10">

        <div className="reveal mb-8">
          <div className="flex items-center gap-2 text-[0.7rem] font-bold tracking-[0.1em] uppercase text-gold-500 mb-3">
            <span className="block w-3.5 h-[1.5px] bg-gold-500 rounded" />
            All Plans
          </div>
          <h2 className="font-display font-bold text-white text-[clamp(1.6rem,4vw,2.6rem)] tracking-tight leading-[1.18] mb-2">
            Every option, side by side.
          </h2>
          <p className="text-white/55 text-[0.9rem] leading-[1.8] max-w-lg">
            Seven wedding plans. Full numbers. Choose with clarity, not assumptions.
          </p>
        </div>

        <div className="reveal overflow-x-auto border border-white/[0.06] rounded-2xl -webkit-overflow-scrolling-touch">
          <table className="w-full border-collapse min-w-[460px]">
            <thead>
              <tr className="bg-navy-600">
                <th className="px-4 py-3.5 text-left text-[0.7rem] font-bold tracking-[0.07em] uppercase text-white/40 border-b border-white/[0.06]">
                  Wedding Plan
                </th>
                <th className="px-4 py-3.5 text-right text-[0.7rem] font-bold tracking-[0.07em] uppercase text-white/40 border-b border-white/[0.06] whitespace-nowrap">
                  Est. Total
                </th>
                <th className="px-4 py-3.5 text-right text-[0.7rem] font-bold tracking-[0.07em] uppercase text-white/40 border-b border-white/[0.06] whitespace-nowrap">
                  Per Head ~
                </th>
                <th className="px-4 py-3.5 text-right text-[0.7rem] font-bold tracking-[0.07em] uppercase text-white/40 border-b border-white/[0.06] whitespace-nowrap">
                  vs 200-Guest
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARE_ROWS.map(row => (
                <tr
                  key={row.label}
                  className={`border-b border-white/[0.05] last:border-b-0 transition-colors hover:bg-white/[0.02] ${
                    row.highlight ? 'bg-gold-500/[0.05]' : ''
                  }`}
                >
                  <td className={`px-4 py-3.5 text-[0.83rem] font-medium ${row.highlight ? 'text-white' : 'text-white/80'}`}>
                    {row.label}
                  </td>
                  <td className={`px-4 py-3.5 text-right font-display font-semibold text-[0.83rem] ${row.highlight ? 'text-gold-400' : 'text-white/70'}`}>
                    {formatNaira(row.total)}
                  </td>
                  <td className={`px-4 py-3.5 text-right text-[0.83rem] ${row.highlight ? 'text-gold-400' : 'text-white/55'}`}>
                    {formatNaira(row.perHead)}
                  </td>
                  <td className="px-4 py-3.5 text-right text-[0.83rem]">
                    {row.chip ? (
                      <span className="inline-block bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[0.67rem] font-bold px-2 py-0.5 rounded">
                        {row.vs}
                      </span>
                    ) : (
                      <span className={row.highlight ? 'text-gold-500 font-semibold' : 'text-white/40'}>
                        {row.vs}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </section>
  )
}
