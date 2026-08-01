import Image from 'next/image'
import { profile } from '@/data/profile'

type BrandLogoTone = 'primary' | 'light' | 'dark'

type BrandLogoProps = {
  tone?: BrandLogoTone
  showLabel?: boolean
  showSubtitle?: boolean
  className?: string
  iconClassName?: string
  labelClassName?: string
  subtitleClassName?: string
}

const logoSources: Record<BrandLogoTone, string> = {
  primary: '/logo.svg',
  light: '/logo-light.svg',
  dark: '/logo-dark.svg',
}

export default function BrandLogo({
  tone = 'primary',
  showLabel = true,
  showSubtitle = false,
  className = '',
  iconClassName = '',
  labelClassName = '',
  subtitleClassName = '',
}: BrandLogoProps) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`.trim()}>
      <Image
        src={logoSources[tone]}
        alt=""
        aria-hidden="true"
        width={48}
        height={48}
        className={`shrink-0 ${iconClassName}`.trim()}
        priority={false}
      />

      {showLabel && (
        <div className="flex flex-col leading-none">
          <span
            className={`text-[0.86rem] font-semibold uppercase tracking-[0.28em] ${labelClassName}`.trim()}
            style={{ fontFamily: 'var(--font-inter), Inter, sans-serif' }}
          >
            {profile.name}
          </span>

          {showSubtitle && (
            <span
              className={`mt-1 text-[0.58rem] uppercase tracking-[0.34em] opacity-60 ${subtitleClassName}`.trim()}
              style={{ fontFamily: 'var(--font-inter), Inter, sans-serif' }}
            >
              {profile.role}
            </span>
          )}
        </div>
      )}
    </div>
  )
}