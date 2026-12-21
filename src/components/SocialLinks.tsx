import { siGithub, siInstagram, siX, siYoutube } from 'simple-icons'
import { socialLinks, type SocialPlatform } from '../data/portfolio'

function PlatformIcon({ platform }: { platform: SocialPlatform }) {
  if (platform === 'github') {
    return (
      <svg viewBox="0 0 24 24" className="h-[17px] w-[17px] fill-current" aria-hidden="true">
        <path d={siGithub.path} />
      </svg>
    )
  }

  if (platform === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" className="h-[16px] w-[16px] fill-current" aria-hidden="true">
        <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
      </svg>
    )
  }

  if (platform === 'youtube') {
    return (
      <svg viewBox="0 0 24 24" className="h-[17px] w-[17px] fill-current" aria-hidden="true">
        <path d={siYoutube.path} />
      </svg>
    )
  }

  if (platform === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" className="h-[16px] w-[16px] fill-current" aria-hidden="true">
        <path d={siInstagram.path} />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" className="h-[15px] w-[15px] fill-current" aria-hidden="true">
      <path d={siX.path} />
    </svg>
  )
}

export function SocialLinks() {
  return (
    <nav className="flex items-center gap-2.5 sm:gap-3" aria-label="Social profiles">
      {socialLinks.map(({ label, platform, url }) => (
        <a
          key={platform}
          href={url}
          target="_blank"
          rel="noreferrer"
          aria-label={label}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#080c14]/55 text-[#eef3f9] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4da3ff] hover:text-[#66b2ff] hover:shadow-[0_0_16px_rgba(47,141,255,0.4)]"
        >
          <PlatformIcon platform={platform} />
        </a>
      ))}
    </nav>
  )
}
