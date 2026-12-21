import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, CheckCircle2, Copy, Mail, Send, X } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { siGithub, siTelegram } from 'simple-icons'
import { RevealBlock, SectionBadge, SpotlightCard } from '../components/MotionPrimitives'
import { contactChannels, portfolio } from '../data/portfolio'
import { EASE_PREMIUM } from '../lib/motion'

function ChannelIcon({ id }: { id: string }) {
  if (id === 'email') {
    return <Mail size={30} strokeWidth={1.8} className="text-white" />
  }
  if (id === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" className="h-8 w-8 fill-[#38bdf8]" aria-hidden="true">
        <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
      </svg>
    )
  }
  if (id === 'github') {
    return (
      <svg viewBox="0 0 24 24" className="h-8 w-8 fill-white" aria-hidden="true">
        <path d={siGithub.path} />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" className="h-8 w-8 fill-[#60c8ff]" aria-hidden="true">
      <path d={siTelegram.path} />
    </svg>
  )
}

export function ContactSection() {
  const [formOpen, setFormOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [isSending, setIsSending] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [copied, setCopied] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${portfolio.email}`
    }
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) return
    setIsSending(true)
    setSubmitError('')

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${portfolio.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          _subject: `New portfolio message from ${name.trim()}`,
          _template: 'table',
        }),
      })

      if (!response.ok) throw new Error('Unable to send message')

      setSubmitted(true)
      setName('')
      setEmail('')
      setMessage('')
      setTimeout(() => {
        setSubmitted(false)
        setFormOpen(false)
      }, 2200)
    } catch {
      setSubmitError('Message could not be sent. Please try again or email me directly.')
    } finally {
      setIsSending(false)
    }
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#04060a] py-24 sm:py-28 lg:py-36"
    >
      <div className="section-glow-divider absolute inset-x-0 top-0" />

      <div className="pointer-events-none absolute inset-0 z-0">
        <img
          src="/images/contact-horizon.jpg"
          alt="Glowing blue curved horizon backdrop"
          className="h-full w-full object-cover object-bottom opacity-95"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(4,6,10,0.88) 0%, rgba(4,6,10,0.62) 38%, rgba(4,6,10,0.18) 70%, rgba(4,6,10,0.1) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(4,6,10,0.92) 0%, rgba(4,6,10,0.15) 26%, rgba(4,6,10,0) 78%, rgba(3,5,8,0.88) 100%)',
          }}
        />
      </div>

      {/* Floating Glowing Paper Plane Accent */}
      <div
        aria-hidden="true"
        className="animate-plane-glide pointer-events-none absolute right-[8%] top-[14%] z-10 hidden text-[#56c7ff] drop-shadow-[0_0_24px_rgba(56,192,255,0.8)] sm:block"
      >
        <Send size={42} strokeWidth={1.6} />
      </div>

      <div className="relative z-10 mx-auto grid max-w-[1460px] grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-14">
        <div className="lg:col-span-6">
          <RevealBlock>
            <SectionBadge label="Get in Touch" />
          </RevealBlock>

          <RevealBlock delay={0.08}>
            <h2 className="mt-6 text-[42px] font-extrabold leading-[1.06] tracking-[-0.035em] text-white sm:text-[52px] lg:text-[58px]">
              Let&apos;s <span className="text-electric">Talk</span>
            </h2>
          </RevealBlock>

          <RevealBlock delay={0.14}>
            <p className="mt-4 max-w-[420px] text-[16px] leading-[1.7] text-[#c2cde0] sm:text-[17.5px]">
              Have a project in mind or just want to say hi? I&apos;d love to hear from you!
            </p>
          </RevealBlock>

          <RevealBlock delay={0.22}>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => setFormOpen(true)}
                className="cta-pill-blue group"
              >
                <span>Contact Me</span>
                <ArrowRight
                  size={16}
                  strokeWidth={2.4}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="cta-pill-outline h-auto min-h-[46px] max-w-full break-all py-2 text-[13px]"
              >
                {copied ? (
                  <>
                    <Check size={14} className="text-emerald-400" />
                    <span className="text-emerald-300">Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} className="text-[#8abfff]" />
                    <span>{portfolio.email}</span>
                  </>
                )}
              </button>
            </div>
          </RevealBlock>
        </div>

        {/* Right 2x2 Floating Social Contact Tiles */}
        <div className="flex justify-center lg:col-span-6 lg:justify-end">
          <div className="grid w-full max-w-[290px] grid-cols-2 gap-4 sm:max-w-[320px] sm:gap-5">
            {contactChannels.map((channel, idx) => (
              <motion.a
                key={channel.id}
                href={channel.href}
                target={channel.id === 'email' ? undefined : '_blank'}
                rel={channel.id === 'email' ? undefined : 'noreferrer'}
                initial={{ opacity: 0, y: 24, scale: 0.92, filter: 'blur(4px)' }}
                whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, ease: EASE_PREMIUM, delay: 0.1 + idx * 0.08 }}
                aria-label={channel.label}
                className="group"
              >
                <SpotlightCard className="glass-panel-premium flex aspect-square flex-col items-center justify-center gap-2.5 rounded-3xl p-4 transition-all duration-300 hover:-translate-y-2 hover:border-[#55b2ff]/65 hover:shadow-[0_20px_44px_rgba(32,126,255,0.32)]">
                  <span className="transition-transform duration-300 group-hover:scale-110">
                    <ChannelIcon id={channel.id} />
                  </span>
                  <span className="text-[12px] font-medium text-[#d4e1f2] group-hover:text-white">
                    {channel.label}
                  </span>
                </SpotlightCard>
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Contact Form Modal */}
      <AnimatePresence>
        {formOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFormOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.28, ease: EASE_PREMIUM }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel-premium relative max-h-[calc(100svh-1.5rem)] w-full max-w-lg overscroll-contain overflow-y-auto rounded-3xl p-5 sm:max-h-[90vh] sm:p-8"
            >
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                aria-label="Close contact form"
                className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/85 transition hover:border-white/50 hover:text-white"
              >
                <X size={18} />
              </button>

              {submitted ? (
                <div className="flex flex-col items-center py-10 text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 shadow-[0_0_24px_rgba(16,185,129,0.35)]">
                    <CheckCircle2 size={34} />
                  </span>
                  <h3 className="mt-4 text-2xl font-bold text-white">Message Sent!</h3>
                  <p className="mt-2 max-w-xs text-sm text-[#b9c6db]">
                    Thanks for reaching out. I&apos;ll get back to you shortly.
                  </p>
                </div>
              ) : (
                <>
                  <SectionBadge label="Send a Message" />
                  <h3 className="mt-4 text-2xl font-extrabold text-white sm:text-3xl">
                    Start a <span className="text-electric">Project</span>
                  </h3>
                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div>
                      <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-[#b9c6db]">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Vivek Kumar"
                        className="w-full rounded-xl border border-white/15 bg-[#060b14]/80 px-4 py-3 text-sm text-white placeholder:text-white/35 transition focus:border-[#4da3ff] focus:bg-[#091224]"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-[#b9c6db]">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-white/15 bg-[#060b14]/80 px-4 py-3 text-sm text-white placeholder:text-white/35 transition focus:border-[#4da3ff] focus:bg-[#091224]"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-[#b9c6db]">
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell me about your website or video editing project..."
                        className="w-full resize-none rounded-xl border border-white/15 bg-[#060b14]/80 px-4 py-3 text-sm text-white placeholder:text-white/35 transition focus:border-[#4da3ff] focus:bg-[#091224]"
                      />
                    </div>
                    {submitError && (
                      <p role="alert" className="rounded-xl border border-rose-400/30 bg-rose-500/10 px-3 py-2.5 text-center text-xs text-rose-200">
                        {submitError}
                      </p>
                    )}
                    <button type="submit" disabled={isSending} className="cta-pill-blue w-full justify-center disabled:cursor-not-allowed disabled:opacity-70">
                      <span>{isSending ? 'Sending...' : 'Send Message'}</span>
                      <Send size={15} />
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
