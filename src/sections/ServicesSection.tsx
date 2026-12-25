import { ArrowRight, Check, Clapperboard, Code2, Layers } from 'lucide-react'
import { RevealBlock, SectionBadge, SpotlightCard } from '../components/MotionPrimitives'
import { servicesData } from '../data/portfolio'
import { openContactForm } from '../lib/contact'

const icons = { web: Code2, video: Clapperboard, both: Layers }

export function ServicesSection() {
  return (
    <section id="services" className="relative overflow-hidden bg-[#050810] py-24 sm:py-28 lg:py-32">
      <div className="section-glow-divider absolute inset-x-0 top-0" />
      <div className="relative z-10 mx-auto max-w-[1460px] px-5 sm:px-8 lg:px-14">
        <div className="max-w-[680px]">
          <RevealBlock><SectionBadge label="Services" /></RevealBlock>
          <RevealBlock delay={0.08}>
            <h2 className="mt-6 text-[38px] font-extrabold leading-[1.08] tracking-[-0.035em] text-white sm:text-[48px] lg:text-[54px]">
              What I can <span className="text-electric">do for you</span>
            </h2>
          </RevealBlock>
          <RevealBlock delay={0.14}>
            <p className="mt-4 text-[15.5px] leading-[1.7] text-[#b8c4d6] sm:text-[16.5px]">
              Pick what you need and the message form opens with it already selected.
            </p>
          </RevealBlock>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-3 lg:gap-5">
          {servicesData.map((service, index) => {
            const Icon = icons[service.id]
            return (
              <RevealBlock key={service.id} delay={index * 0.08} className="h-full">
                <SpotlightCard className="glass-panel-premium flex h-full flex-col rounded-[26px] p-6 transition-colors duration-300 hover:border-[#58b4ff]/45 sm:p-8">
                  <Icon size={28} strokeWidth={1.6} className="text-[#6cc4ff]" aria-hidden="true" />
                  <h3 className="mt-6 text-[23px] font-bold tracking-[-0.025em] text-white">{service.title}</h3>
                  <p className="mt-3 text-[15px] leading-[1.65] text-[#b3c1d6]">{service.description}</p>
                  <ul className="mb-8 mt-6 space-y-3">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-[14.5px] text-[#e3ecf8]">
                        <Check size={16} strokeWidth={2.4} className="mt-[3px] shrink-0 text-[#45b8ff]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => openContactForm(service.topic)}
                    className="group mt-auto flex w-full items-center justify-between border-t border-white/10 pt-5 text-left text-[14.5px] font-semibold text-[#a6d5ff] transition-colors hover:text-white"
                  >
                    <span>{service.action}</span>
                    <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
                  </button>
                </SpotlightCard>
              </RevealBlock>
            )
          })}
        </div>
      </div>
    </section>
  )
}
