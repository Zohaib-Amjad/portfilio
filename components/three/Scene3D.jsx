'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  AdditiveBlending,
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  DodecahedronGeometry,
  EdgesGeometry,
  IcosahedronGeometry,
  LineBasicMaterial,
  MathUtils,
  MeshStandardMaterial,
  OctahedronGeometry,
  TetrahedronGeometry,
  TorusGeometry,
} from 'three'

// Teal/cyan palette matching the site theme. Fog uses the page background so
// distant shapes dissolve into the dark instead of ending abruptly. Lines and
// dust use additive blending so they glow against the background.
const PALETTE = {
  fog: '#021118',
  line: '#60bdce',
  lineOpacity: 0.55,
  glass: '#073746',
  glassEmissive: '#0e4e5e',
  core: '#165e6f',
  coreEmissive: '#60bdce',
  dust: '#60bdce',
  dustOpacity: 0.55,
  ambient: 0.25,
  key: '#e8fafa',
  keyIntensity: 1.6,
  rim: '#1e7e92',
  rimIntensity: 2.4,
}

// How far (in world units) the camera descends between the top and bottom of the page.
const TRAVEL = 64
const SHAPE_TYPES = ['ico', 'oct', 'tet', 'box', 'torus', 'dodeca']

function seededRandom(seed) {
  let value = seed
  return () => {
    value = (value + 0x6d2b79f5) | 0
    let t = Math.imul(value ^ (value >>> 15), 1 | value)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])

  return reduced
}

// Pointer position (-1..1) and page scroll progress (0..1), read every frame.
// The canvas ignores pointer events so the page stays clickable; listen on window.
function usePageInput() {
  const input = useRef({ px: 0, py: 0, progress: 0 })

  useEffect(() => {
    const onPointer = (event) => {
      input.current.px = (event.clientX / window.innerWidth) * 2 - 1
      input.current.py = -((event.clientY / window.innerHeight) * 2 - 1)
    }
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      input.current.progress = max > 0 ? Math.min(1, window.scrollY / max) : 0
    }

    onScroll()
    window.addEventListener('pointermove', onPointer, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return input
}

function CameraRig({ input, reduced }) {
  const camera = useThree((state) => state.camera)

  useFrame(() => {
    if (reduced) return
    const { px, py, progress } = input.current
    const targetX = px * 0.7
    const targetY = -progress * TRAVEL + py * 0.35
    camera.position.x += (targetX - camera.position.x) * 0.05
    camera.position.y += (targetY - camera.position.y) * 0.08
    camera.lookAt(camera.position.x * 0.4, camera.position.y, 0)
  })

  return null
}

function Core({ input, reduced, compact }) {
  const group = useRef(null)
  const inner = useRef(null)
  const shell = useRef(null)
  const orbit = useRef(null)
  const shellGeometry = useMemo(() => new EdgesGeometry(new IcosahedronGeometry(1.9, 1)), [])
  const innerEdges = useMemo(() => new EdgesGeometry(new IcosahedronGeometry(1.16, 0)), [])

  // Desktop: a halo set back behind the hero portrait's head. Smaller screens: tucked
  // top-right, away from the text.
  const base = compact ? [1.9, 2.6, -5] : [2.6, 2.1, -6]
  const scale = compact ? 0.62 : 1.15

  useFrame((state, delta) => {
    if (reduced) return
    inner.current.rotation.x += delta * 0.12
    inner.current.rotation.y += delta * 0.18
    shell.current.rotation.y -= delta * 0.07
    shell.current.rotation.x += delta * 0.03
    orbit.current.rotation.z += delta * 0.22

    const node = group.current
    node.position.y = base[1] + Math.sin(state.clock.elapsedTime * 0.6) * 0.12
    node.rotation.x = MathUtils.lerp(node.rotation.x, -input.current.py * 0.3, 0.04)
    node.rotation.y = MathUtils.lerp(node.rotation.y, input.current.px * 0.45, 0.04)
  })

  return (
    <group ref={group} position={base} scale={scale}>
      {/* Cyan light inside the core so its facets and the shards nearby glow. */}
      <pointLight color={PALETTE.coreEmissive} intensity={18} distance={9} position={[0, 0, 1.8]} />

      <mesh ref={inner}>
        <icosahedronGeometry args={[1.15, 0]} />
        <meshStandardMaterial
          color={PALETTE.core}
          emissive={PALETTE.coreEmissive}
          emissiveIntensity={0.35}
          flatShading
          roughness={0.3}
          metalness={0.4}
        />
        <lineSegments geometry={innerEdges}>
          <lineBasicMaterial
            color={PALETTE.line}
            transparent
            opacity={0.9}
            blending={AdditiveBlending}
            depthWrite={false}
          />
        </lineSegments>
      </mesh>

      <lineSegments ref={shell} geometry={shellGeometry}>
        <lineBasicMaterial
          color={PALETTE.line}
          transparent
          opacity={0.6}
          blending={AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>

      <group rotation={[1.15, 0.25, 0]}>
        <group ref={orbit}>
          <mesh>
            <torusGeometry args={[2.75, 0.012, 6, 180]} />
            <meshBasicMaterial
              color={PALETTE.line}
              transparent
              opacity={0.55}
              blending={AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
          <mesh position={[2.75, 0, 0]}>
            <sphereGeometry args={[0.09, 16, 16]} />
            <meshBasicMaterial color="#d5eef0" />
          </mesh>
          <mesh position={[-2.75, 0, 0]}>
            <octahedronGeometry args={[0.13, 0]} />
            <meshBasicMaterial color={PALETTE.line} />
          </mesh>
        </group>
      </group>

      <group rotation={[-0.5, 0.9, 0.3]}>
        <mesh>
          <torusGeometry args={[3.35, 0.007, 6, 200]} />
          <meshBasicMaterial
            color={PALETTE.line}
            transparent
            opacity={0.28}
            blending={AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      </group>
    </group>
  )
}

function FloatingShapes({ reduced, compact }) {
  const refs = useRef([])
  const count = compact ? 18 : 34

  const geometries = useMemo(() => {
    const solids = {
      ico: new IcosahedronGeometry(1, 0),
      oct: new OctahedronGeometry(1, 0),
      tet: new TetrahedronGeometry(1, 0),
      box: new BoxGeometry(1.3, 1.3, 1.3),
      torus: new TorusGeometry(0.75, 0.24, 10, 36),
      dodeca: new DodecahedronGeometry(1, 0),
    }
    const edges = Object.fromEntries(
      Object.entries(solids).map(([key, geometry]) => [key, new EdgesGeometry(geometry, 12)]),
    )
    return { solids, edges }
  }, [])

  // Shared materials: glowing cyan edges, and dark teal "glass" for solid shards.
  const materials = useMemo(
    () => ({
      line: new LineBasicMaterial({
        color: PALETTE.line,
        transparent: true,
        opacity: PALETTE.lineOpacity,
        blending: AdditiveBlending,
        depthWrite: false,
      }),
      glass: new MeshStandardMaterial({
        color: PALETTE.glass,
        emissive: PALETTE.glassEmissive,
        emissiveIntensity: 0.5,
        flatShading: true,
        roughness: 0.25,
        metalness: 0.35,
        transparent: true,
        opacity: 0.85,
      }),
    }),
    [],
  )

  // Spread shapes down the whole scroll path. Near shapes are thin wireframes
  // kept toward the edges so they don't compete with text; solid shards only
  // appear deeper in, where the fog softens them.
  const items = useMemo(() => {
    const random = seededRandom(7)
    return Array.from({ length: count }, (_, index) => {
      // On narrow screens text spans the full width, so keep every shape deeper and fainter.
      const z = (compact ? -7 : -3) - random() * 14
      const near = z > -7
      const side = random() > 0.5 ? 1 : -1
      const spread = compact ? 3.4 : 7.5
      const minX = near ? (compact ? 1.8 : 4.2) : 0.6
      const x = side * (minX + random() * (spread - minX + Math.abs(z) * 0.35))
      const y = 3 - (index / count) * (TRAVEL + 8) - random() * 3
      const wireRoll = random()
      return {
        type: SHAPE_TYPES[index % SHAPE_TYPES.length],
        wire: near || wireRoll > 0.4,
        position: [x, y, z],
        rotation: [random() * Math.PI * 2, random() * Math.PI * 2, 0],
        scale: 0.28 + random() * 0.55,
        spin: [(random() - 0.5) * 0.5, (random() - 0.5) * 0.5],
        phase: random() * Math.PI * 2,
        bob: 0.1 + random() * 0.25,
      }
    })
  }, [count, compact])

  useFrame((state, delta) => {
    if (reduced) return
    const time = state.clock.elapsedTime
    items.forEach((item, index) => {
      const node = refs.current[index]
      if (!node) return
      node.rotation.x += item.spin[0] * delta
      node.rotation.y += item.spin[1] * delta
      node.position.y = item.position[1] + Math.sin(time * 0.5 + item.phase) * item.bob
    })
  })

  return items.map((item, index) =>
    item.wire ? (
      <lineSegments
        key={index}
        ref={(node) => (refs.current[index] = node)}
        geometry={geometries.edges[item.type]}
        material={materials.line}
        position={item.position}
        rotation={item.rotation}
        scale={item.scale}
      />
    ) : (
      <mesh
        key={index}
        ref={(node) => (refs.current[index] = node)}
        geometry={geometries.solids[item.type]}
        material={materials.glass}
        position={item.position}
        rotation={item.rotation}
        scale={item.scale}
      >
        <lineSegments geometry={geometries.edges[item.type]} material={materials.line} />
      </mesh>
    ),
  )
}

function Dust({ compact }) {
  const count = compact ? 600 : 1400

  const geometry = useMemo(() => {
    const random = seededRandom(42)
    const positions = new Float32Array(count * 3)
    for (let index = 0; index < count; index += 1) {
      positions[index * 3] = (random() - 0.5) * 30
      positions[index * 3 + 1] = 8 - random() * (TRAVEL + 18)
      positions[index * 3 + 2] = 2 - random() * 24
    }
    const buffer = new BufferGeometry()
    buffer.setAttribute('position', new BufferAttribute(positions, 3))
    return buffer
  }, [count])

  return (
    <points geometry={geometry}>
      <pointsMaterial
        color={PALETTE.dust}
        size={0.05}
        sizeAttenuation
        transparent
        opacity={PALETTE.dustOpacity}
        blending={AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}

function SceneContents({ input, reduced }) {
  const width = useThree((state) => state.size.width)
  const compact = width < 1024

  return (
    <>
      <fog attach="fog" args={[PALETTE.fog, 9, 30]} />
      <ambientLight intensity={PALETTE.ambient} />
      <directionalLight position={[5, 6, 8]} color={PALETTE.key} intensity={PALETTE.keyIntensity} />
      <directionalLight position={[-6, -3, -4]} color={PALETTE.rim} intensity={PALETTE.rimIntensity} />

      <CameraRig input={input} reduced={reduced} />
      <Core input={input} reduced={reduced} compact={compact} />
      <FloatingShapes reduced={reduced} compact={compact} />
      <Dust compact={compact} />
    </>
  )
}

export default function Scene3D({ onReady }) {
  const reduced = usePrefersReducedMotion()
  const input = usePageInput()

  return (
    <Canvas
      frameloop={reduced ? 'demand' : 'always'}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ position: [0, 0, 10], fov: 45, near: 0.1, far: 60 }}
      onCreated={() => onReady?.()}
    >
      <SceneContents input={input} reduced={reduced} />
    </Canvas>
  )
}
