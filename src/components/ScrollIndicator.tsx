import { portfolio } from '../data/portfolio'

export function ScrollIndicator() {
  return (
    <a
      href={portfolio.nextAnchor}
      aria-label="Scroll down to About section"
      className="group flex flex-col items-center gap-2 text-[#dbe4f0] transition-colors hover:text-white"
    >
      <div className="flex items-center gap-4">
        <span className="h-px w-16 bg-gradient-to-r from-transparent to-white/40 sm:w-24" />
        <span className="relative flex h-[30px] w-[19px] justify-center rounded-full border-[1.75px] border-white/85 pt-[6px] transition-colors group-hover:border-[#60b0ff]">
          <span className="animate-scroll-wheel h-[6px] w-[2.5px] rounded-full bg-white group-hover:bg-[#60b0ff]" />
        </span>
        <span className="h-px w-16 bg-gradient-to-l from-transparent to-white/40 sm:w-24" />
      </div>
      <span className="text-[12px] font-medium tracking-[0.02em] text-[#d5deea] group-hover:text-white">
        Scroll Down
      </span>
    </a>
  )
}
