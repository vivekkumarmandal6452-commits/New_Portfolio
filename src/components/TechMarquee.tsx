const items = [
  'React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Supabase', 'PostgreSQL', 'MongoDB',
  'Premiere Pro', 'After Effects', 'Motion Graphics', 'Color Grading', 'Sound Design',
]

export function TechMarquee() {
  return (
    <div className="marquee relative overflow-hidden border-y border-white/[0.07] bg-[#04060a] py-5 sm:py-6">
      <p className="sr-only">{`Tools I work with: ${items.join(', ')}`}</p>
      <div aria-hidden="true" className="marquee-track flex w-max">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {items.map((item) => (
              <span key={item} className="flex items-center whitespace-nowrap text-[17px] font-semibold tracking-[-0.02em] text-white/45 sm:text-[20px]">
                <span className="px-6 sm:px-8">{item}</span>
                <span className="text-[#4da3ff]/60">/</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
