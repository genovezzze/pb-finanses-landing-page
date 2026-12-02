import type { CSSProperties, ReactNode } from 'react'

/** Lightweight hover and press feedback without loading an animation runtime. */
export function Tappable({
  children,
  className,
  style,
  lift = -2,
}: {
  children: ReactNode
  className?: string
  style?: CSSProperties
  lift?: number
}) {
  return (
    <span
      className={`tappable${className ? ` ${className}` : ''}`}
      style={{
        display: 'inline-flex',
        '--tap-lift': `${lift}px`,
        ...style,
      } as CSSProperties}
    >
      {children}
    </span>
  )
}
