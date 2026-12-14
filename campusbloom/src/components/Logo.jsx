import { useId } from 'react'

// The CampusBloom mark: a graduation cap with a small green sprout-coloured tassel.
export function LogoMark({ size = 40 }) {
  const gradient = useId()
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" role="img" aria-label="CampusBloom logo">
      <defs>
        <linearGradient id={gradient} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3987F5" />
          <stop offset="1" stopColor="#8175E8" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="13" fill={`url(#${gradient})`} />
      <path d="M24 11 40 19.5 24 28 8 19.5Z" fill="#fff" />
      <path d="M15 24.2v6.1c0 2.3 4.1 4.7 9 4.7s9-2.4 9-4.7v-6.1L24 29.6Z" fill="#fff" fillOpacity=".82" />
      <path d="M38 21v9.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      <circle cx="38" cy="32.5" r="2.3" fill="#42A889" />
    </svg>
  )
}

export function Logo({ compact = false, size = 40 }) {
  return (
    <div className="logo">
      <LogoMark size={size} />
      {!compact && (
        <div className="logo-text">
          <strong>CampusBloom</strong>
          <span>Student management</span>
        </div>
      )}
    </div>
  )
}
