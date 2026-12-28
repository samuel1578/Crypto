import type { CSSProperties } from 'react'

type BrandLogoProps = {
  height?: number
  style?: CSSProperties
  className?: string
}

export function BrandLogo({ height = 32, style, className }: BrandLogoProps) {
  return (
    <span
      className={`car-brand-logo${className ? ` ${className}` : ''}`}
      role="img"
      aria-label="Crypto Recovery"
      style={{ height, ...style }}
    >
      <img
        className="car-brand-logo__image car-brand-logo__image--light"
        src="/brand/logo-light.png"
        alt=""
      />
      <img
        className="car-brand-logo__image car-brand-logo__image--dark"
        src="/brand/logo-dark.png"
        alt=""
      />
    </span>
  )
}
