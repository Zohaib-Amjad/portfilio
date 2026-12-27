// Shared scroll-reveal: elements stand up from a backward lean as they enter,
// pivoting on their bottom edge. Spread onto a framer-motion element.
export function rise3D(delay = 0, amount = 0.2) {
  return {
    initial: { opacity: 0, y: 36, rotateX: 18 },
    whileInView: { opacity: 1, y: 0, rotateX: 0 },
    transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] },
    viewport: { once: true, amount },
    style: { transformPerspective: 1200, transformOrigin: '50% 100%' },
  }
}
