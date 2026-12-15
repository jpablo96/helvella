interface IconProps {
  size?: number
  className?: string
}

const stroke = {
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const

/** A hand holding a freshly made tulip. */
export function IconArtisan({ size = 32, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...stroke}>
      <path d="M12 12.5V9M12 12q.8-3.7 4.8-3.5Q16 12 12 12Z" />
      <path d="M8 2.4 10.4 4 12 1.6 13.6 4 16 2.4V5a4 4 0 0 1-8 0Z" fill="currentColor" fillOpacity=".16" />
      <rect x="1.5" y="13" width="3.5" height="8" rx=".8" />
      <path d="M5 14h3.1c1.9 0 2.8 1.7 4.5 1.7h2a1.45 1.45 0 0 1 0 2.9H10" />
      <path d="m15.7 18.1 4.3-3.4c1.7-1.2 3.5.9 2 2.3l-5.6 4.4c-.9.7-2.2.9-3.4.6l-8-2" />
    </svg>
  )
}

/** A continuous loop for flowers that never wilt. */
export function IconEternal({ size = 32, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...stroke}>
      <path d="M12 13C9.7 10.2 8 8 5.8 8a5 5 0 0 0 0 10c4.6 0 7.8-10 12.4-10a5 5 0 0 1 0 10C16 18 14.3 15.8 12 13Z" strokeWidth="1.95" />
      <path d="M12 1.5q.4 3.2 3.5 3.6Q12.4 5.5 12 9q-.4-3.5-3.5-3.9Q11.6 4.7 12 1.5Z" fill="currentColor" strokeWidth=".8" />
    </svg>
  )
}

/** A painter's palette for choosing a custom colour combination. */
export function IconPersonalized({ size = 32, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M12 2a10 10 0 1 0 0 20c2.1 0 2.9-1.8 1.8-3.5-1.5-2.2 0-4 2.3-4h1.8c2.6 0 4.1-1.7 4.1-4C22 5.9 17.4 2 12 2Z" {...stroke} />
      <g fill="currentColor">
        <circle cx="6.5" cy="14" r="1.5" />
        <circle cx="7.6" cy="8.6" r="1.5" />
        <circle cx="12.5" cy="6.5" r="1.5" />
        <circle cx="17.1" cy="9.3" r="1.5" />
      </g>
    </svg>
  )
}

export function IconShipping({ size = 20, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...stroke}>
      <path d="M3.5 7V4.5H14v13H9M5 17.5H3.5V15M1 10h6m-5 2.8h3" />
      <path d="M14 7.5h4.8l3.7 5v5H21m-4 0h-3M17 8v4.5h5.5" />
      <g fill="currentColor" fillOpacity=".16">
        <circle cx="7" cy="17.5" r="2.1" />
        <circle cx="19" cy="17.5" r="2.1" />
      </g>
    </svg>
  )
}

/** Traffic cone: work in progress. */
export function IconConstruction({ size = 32, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M10.2 3h3.6l4.4 16H5.8z" {...stroke} />
      <path d="M8.6 8.8h6.8M7.2 13.9h9.6" {...stroke} />
      <path d="M3 21h18" {...stroke} />
    </svg>
  )
}
