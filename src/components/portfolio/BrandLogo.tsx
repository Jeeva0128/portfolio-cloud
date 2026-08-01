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

export default function BrandLogo({
  showLabel = true,
  showSubtitle = false,
  className = '',
  iconClassName = '',
  labelClassName = '',
  subtitleClassName = '',
}: BrandLogoProps) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`.trim()}>
      <div
        aria-hidden="true"
        className={`shrink-0 ${iconClassName}`.trim()}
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