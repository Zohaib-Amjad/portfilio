'use client'

import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'

const SPRING = { stiffness: 170, damping: 18, mass: 0.6 }

/**
 * A surface that tilts toward the pointer in 3D, with a drop shadow cast away
 * from the tilt (no glare or highlight on the surface itself). `baseX`/`baseY` give it a resting angle; with
 * `preserve`, children can float off it using translateZ. Tilting only follows
 * the pointer on mouse/trackpad devices and is off for reduced motion.
 */
export default function Tilt({
  children,
  className = '',
  max = 6,
  baseX = 0,
  baseY = 0,
  perspective = 1100,
  shadow = true,
  preserve = false,
  style,
  ...rest
}) {
  const ref = useRef(null)
  const prefersReduced = useReducedMotion()
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(hover: hover) and (pointer: fine)')
    const sync = () => setEnabled(query.matches && !prefersReduced)
    sync()
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [prefersReduced])

  const pointerX = useMotionValue(0.5)
  const pointerY = useMotionValue(0.5)
  const hover = useMotionValue(0)
  const x = useSpring(pointerX, SPRING)
  const y = useSpring(pointerY, SPRING)
  const active = useSpring(hover, SPRING)

  const rotateY = useTransform(x, [0, 1], [baseY - max, baseY + max])
  const rotateX = useTransform(y, [0, 1], [baseX + max, baseX - max])
  const shadowX = useTransform(x, (value) => (0.5 - value) * 36)
  const shadowY = useTransform(y, (value) => (0.5 - value) * 36 + 24)
  const castShadow = useMotionTemplate`${shadowX}px ${shadowY}px 56px -14px rgb(0 0 0 / var(--tilt-shadow-strength))`

  const handleMove = (event) => {
    if (!enabled || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    pointerX.set((event.clientX - rect.left) / rect.width)
    pointerY.set((event.clientY - rect.top) / rect.height)
    hover.set(1)
  }

  const handleLeave = () => {
    pointerX.set(0.5)
    pointerY.set(0.5)
    hover.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: perspective,
        transformStyle: preserve ? 'preserve-3d' : undefined,
        ...style,
      }}
      className={`relative ${className}`}
      {...rest}
    >
      {children}
      {shadow && enabled && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 rounded-[inherit]"
          style={{ boxShadow: castShadow, opacity: active }}
        />
      )}
    </motion.div>
  )
}
