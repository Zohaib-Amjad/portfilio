'use client'

import { Component, useState } from 'react'
import dynamic from 'next/dynamic'

// WebGL only exists in the browser, so the scene never renders on the server.
const Scene3D = dynamic(() => import('@/components/three/Scene3D'), { ssr: false })

// If WebGL is unavailable or the scene throws, drop the background and keep the page.
class SceneBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch() {}

  render() {
    return this.state.failed ? null : this.props.children
  }
}

export default function Background3D() {
  const [ready, setReady] = useState(false)

  return (
    <>
      <div aria-hidden="true" className="ambient-glow pointer-events-none fixed inset-0 z-0" />
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-0 transition-opacity duration-1000 ${
          ready ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <SceneBoundary>
          <Scene3D onReady={() => setReady(true)} />
        </SceneBoundary>
      </div>
    </>
  )
}
