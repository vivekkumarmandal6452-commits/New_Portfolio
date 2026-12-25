import { heroStats } from '../data/portfolio'
import { CountUp } from './CountUp'

export function HeroStats() {
  return (
    <dl
      className="mt-10 flex items-stretch sm:mt-11"
      aria-label="Current portfolio achievements"
    >
      {heroStats.map(({ value, label, icon: Icon }, index) => (
        <div
          key={label}
          className={`flex flex-col ${
            index === 0
              ? 'pr-4 sm:pr-8'
              : 'border-l border-white/25 pl-4 pr-4 sm:pl-8 sm:pr-8'
          } ${index === heroStats.length - 1 ? 'pr-0 sm:pr-0' : ''}`}
        >
          <Icon className="mb-2.5 text-[#edf2f8]" size={20} strokeWidth={1.75} aria-hidden="true" />
          <dt className="text-[24px] font-bold leading-none tracking-[-0.03em] text-white sm:text-[26px]">
            <CountUp value={value} />
          </dt>
          <dd className="mt-1.5 whitespace-nowrap text-[12.5px] font-normal text-[#c2cbd8]">
            {label}
          </dd>
        </div>
      ))}
    </dl>
  )
}
