import { portfolio } from '../data/portfolio'

export function RoleBadge() {
  return (
    <div className="inline-flex items-center gap-3 rounded-full border border-white/18 bg-white/[0.04] px-4 py-1.5 text-[12.5px] font-medium tracking-[0.02em] text-[#edf2f8] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_8px_24px_rgba(0,0,0,0.3)] backdrop-blur-xl">
      <span>{portfolio.rolePrimary}</span>
      <span className="text-white/35">/</span>
      <span className="text-[#dce6f5]">{portfolio.roleSecondary}</span>
    </div>
  )
}
