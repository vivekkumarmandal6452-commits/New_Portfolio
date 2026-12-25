import { portfolio } from '../data/portfolio'

export function Footer() {
  return (
    <footer className="relative bg-[#030508]">
      <div className="section-glow-divider" />
      <div className="mx-auto flex max-w-[1460px] flex-col items-center justify-between gap-3 px-5 pb-24 pt-7 text-center text-[13px] text-[#8d99ac] sm:pb-20 sm:flex-row sm:px-8 sm:text-left lg:px-14">
        <a href="#home" className="text-[20px] font-extrabold tracking-[-0.06em] text-white">
          {portfolio.brand}
          <span className="text-white/90">.</span>
        </a>
        <p>© 2026 {portfolio.brand}. Crafted with code, motion &amp; storytelling.</p>
        <a
          href="#home"
          className="inline-flex items-center gap-2 text-[#b8c6db] transition-colors hover:text-[#63b6ff]"
        >
          <span>Back to top</span>
          <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  )
}
