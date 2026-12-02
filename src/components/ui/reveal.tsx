'use client'

import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'

export type RevealVariant = 'up' | 'down' | 'left' | 'right' | 'scale' | 'blur' | 'rise' | 'tilt' | 'wipe'

const INITIAL_STYLES: Record<RevealVariant, CSSProperties> = {
  up: { opacity: 0, transform: 'translateY(16px)' },
  down: { opacity: 0, transform: 'translateY(-16px)' },
  left: { opacity: 0, transform: 'translateX(-24px)' },
  right: { opacity: 0, transform: 'translateX(24px)' },
  scale: { opacity: 0, transform: 'scale(.94)' },
  blur: { opacity: 0, filter: 'blur(6px)' },
  rise: { opacity: 0, transform: 'translateY(34px) scale(.965)', filter: 'blur(8px)' },
  tilt: {
    opacity: 0,
    transform: 'perspective(1000px) translateY(40px) rotateX(14deg) scale(.97)',
  },
  wipe: { opacity: 0, transform: 'translateY(24px)', clipPath: 'inset(0 0 100% 0)' },
}

export function Reveal({
  children,
  variant = 'up',
  delay = 0,
  duration = 0.6,
  once = true,
  emphasis = false,
  className,
  style,
}: {
  children: ReactNode
  variant?: RevealVariant
  delay?: number
  duration?: number
  once?: boolean
  /** Only content that needs to stand out animates in; everything else is static. */
  emphasis?: boolean
  className?: string
  style?: CSSProperties
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(!emphasis)

  useEffect(() => {
    const element = ref.current
    if (!element || !emphasis) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting)
        if (entry.isIntersecting && once) observer.disconnect()
      },
      { threshold: 0.15 },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [once, emphasis])

  const motionStyle: CSSProperties = visible
    ? {
        opacity: 1,
        transform: 'none',
        ...(variant === 'blur' || variant === 'rise' ? { filter: 'blur(0)' } : {}),
        ...(variant === 'wipe' ? { clipPath: 'inset(0 0 0 0)' } : {}),
      }
    : INITIAL_STYLES[variant]

  if (!emphasis) {
    return (
      <div ref={ref} className={className} style={style}>
        {children}
      </div>
    )
  }

  return (
    <div
      ref={ref}
      className={className}
      style={{
        transformOrigin: variant === 'tilt' ? 'center top' : undefined,
        transitionProperty: 'opacity, transform, filter, clip-path',
        transitionDuration: `${duration}s`,
        transitionDelay: `${delay}s`,
        transitionTimingFunction: 'cubic-bezier(.22, 1, .36, 1)',
        ...motionStyle,
        ...style,
      }}
    >
      {children}
    </div>
  )
}
