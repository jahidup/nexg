'use client'

interface SectionHeadingProps {
  title: string
  subtitle?: string
  eyebrow?: string
  center?: boolean
  dark?: boolean
  className?: string
}

export default function SectionHeading({
  title,
  subtitle,
  eyebrow,
  center = true,
  dark = false,
  className = '',
}: SectionHeadingProps) {
  return (
    <div className={`mb-14 ${center ? 'text-center' : ''} ${className}`}>
      {eyebrow && (
        <div className={`flex items-center gap-3 ${center ? 'justify-center' : ''} mb-4`}>
          <span
            className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] ${
              dark ? 'text-[#9AA7BD]' : 'text-[#2563EB]'
            }`}
          >
            <span className="inline-block w-6 h-px bg-current opacity-60" />
            {eyebrow}
          </span>
        </div>
      )}
      {!eyebrow && (
        <div className={`flex items-center gap-3 ${center ? 'justify-center' : ''} mb-5`}>
          <div className="green-divider-sm" />
        </div>
      )}
      <h2
        className={`text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.1] ${
          dark ? 'text-white' : 'text-[#101828]'
        }`}
        style={{ letterSpacing: '-0.02em' }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-5 text-base sm:text-lg font-normal leading-relaxed max-w-2xl ${
            center ? 'mx-auto' : ''
          } ${dark ? 'text-[#C3CCDA]' : 'text-[#667085]'}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
