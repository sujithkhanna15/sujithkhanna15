import { useRef, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useScroll, Float } from '@react-three/drei'
import * as THREE from 'three'

import { IP_MACROS, type VlsiViewMode } from '../data/vlsiChipData'

interface FloatingModelProps {
  degraded?: boolean
  viewMode?: VlsiViewMode
  activeMacroIndex?: number | null
}

/** Deterministic pseudo-random helper (pure, no Math.random during render) */
function seeded(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453
  return x - Math.floor(x)
}

/* ---------- Recursive H-Tree Clock Distribution Network ---------- */
function ClockHTree({ isWireframe }: { isWireframe: boolean }) {
  const segments = useMemo(() => {
    const segs: { pos: [number, number, number]; size: [number, number, number] }[] = []
    // Level 0 central trunk
    segs.push({ pos: [0, 0, 0], size: [0.84, 0.01, 0.016] })
    // Level 1 verticals
    segs.push({ pos: [-0.42, 0, 0], size: [0.014, 0.01, 0.84] })
    segs.push({ pos: [0.42, 0, 0], size: [0.014, 0.01, 0.84] })
    // Level 2 horizontals
    const corners: [number, number][] = [
      [-0.42, 0.42],
      [-0.42, -0.42],
      [0.42, 0.42],
      [0.42, -0.42],
    ]
    corners.forEach(([cx, cz]) => {
      segs.push({ pos: [cx, 0, cz], size: [0.36, 0.008, 0.012] })
      segs.push({ pos: [cx - 0.18, 0, cz], size: [0.01, 0.008, 0.26] })
      segs.push({ pos: [cx + 0.18, 0, cz], size: [0.01, 0.008, 0.26] })
    })
    return segs
  }, [])

  return (
    <group position={[0, 0.025, 0]}>
      {segments.map((seg, i) => (
        <mesh key={i} position={seg.pos}>
          <boxGeometry args={seg.size} />
          <meshStandardMaterial
            color="#34d399"
            emissive="#10b981"
            emissiveIntensity={isWireframe ? 1.4 : 0.85}
            transparent
            opacity={0.85}
          />
        </mesh>
      ))}
    </group>
  )
}

/* ---------- Clock / Data Signal Pulses on Metal Interconnects ---------- */
function SignalPulses({
  count = 28,
  degraded = false,
  layerY,
}: {
  count?: number
  degraded?: boolean
  layerY: number
}) {
  const actualCount = degraded ? Math.floor(count / 2) : count
  const meshRef = useRef<THREE.InstancedMesh>(null!)
  const scroll = useScroll()

  const pulseData = useMemo(() => {
    const temp = new THREE.Object3D()
    const tracks = [-0.68, -0.42, -0.16, 0.16, 0.42, 0.68]
    const data = Array.from({ length: actualCount }, (_, i) => {
      const isHorizontal = i % 2 === 0
      const track = tracks[i % tracks.length]
      return {
        isHorizontal,
        track,
        speed: 0.45 + seeded(i + 1) * 0.55,
        phase: seeded(i + 31) * 2 - 1,
        yJitter: (i % 3) * 0.012,
      }
    })
    return { temp, data }
  }, [actualCount])

  useFrame(({ clock }) => {
    if (!meshRef.current) return
    const t = clock.getElapsedTime()
    const boost = 1 + scroll.offset * 0.8

    pulseData.data.forEach((p, i) => {
      const raw = ((p.phase + t * p.speed * boost + 1) % 2) - 1
      const coord = raw * 0.84
      if (p.isHorizontal) {
        pulseData.temp.position.set(coord, layerY + p.yJitter, p.track)
        pulseData.temp.scale.set(0.09, 0.014, 0.018)
      } else {
        pulseData.temp.position.set(p.track, layerY + p.yJitter, coord)
        pulseData.temp.scale.set(0.018, 0.014, 0.09)
      }
      pulseData.temp.updateMatrix()
      meshRef.current.setMatrixAt(i, pulseData.temp.matrix)
    })
    meshRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, actualCount]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial
        color="#67e8f9"
        emissive="#22d3ee"
        emissiveIntensity={1.6}
        toneMapped={false}
      />
    </instancedMesh>
  )
}

/* ---------- Ambient Electron / Wafer Dust Particles ---------- */
function WaferParticles({ count = 90, degraded = false }: { count?: number; degraded?: boolean }) {
  const actualCount = degraded ? Math.floor(count / 3) : count
  const meshRef = useRef<THREE.InstancedMesh>(null!)
  const scroll = useScroll()

  const particleData = useMemo(() => {
    const temp = new THREE.Object3D()
    const data = Array.from({ length: actualCount }, (_, i) => ({
      position: new THREE.Vector3(
        (seeded(i * 3 + 1) - 0.5) * 12,
        (seeded(i * 3 + 2) - 0.5) * 12,
        (seeded(i * 3 + 3) - 0.5) * 10,
      ),
      speed: 0.1 + seeded(i + 100) * 0.25,
      phase: seeded(i + 200) * Math.PI * 2,
    }))
    return { temp, data }
  }, [actualCount])

  useFrame(({ clock }) => {
    if (!meshRef.current) return
    const t = clock.getElapsedTime()
    const offset = scroll.offset

    particleData.data.forEach((p, i) => {
      particleData.temp.position.set(
        p.position.x + Math.sin(t * p.speed + p.phase) * 0.4,
        p.position.y + Math.cos(t * p.speed * 0.7 + p.phase) * 0.4 - offset * 6,
        p.position.z + Math.sin(t * p.speed * 0.5) * 0.3,
      )
      const s = 0.018 + Math.sin(t * 1.5 + i) * 0.008
      particleData.temp.scale.setScalar(s)
      particleData.temp.updateMatrix()
      meshRef.current.setMatrixAt(i, particleData.temp.matrix)
    })
    meshRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, actualCount]}>
      <octahedronGeometry args={[1, 0]} />
      <meshStandardMaterial
        color="#67e8f9"
        emissive="#0891b2"
        emissiveIntensity={0.6}
        transparent
        opacity={0.55}
      />
    </instancedMesh>
  )
}

/* ---------- 3D Silicon Die & SoC Package ---------- */
function SiliconSocModel({
  degraded = false,
  viewMode = 'assembled',
  activeMacroIndex = null,
}: {
  degraded?: boolean
  viewMode: VlsiViewMode
  activeMacroIndex?: number | null
}) {
  const socRef = useRef<THREE.Group>(null!)
  const substrateRef = useRef<THREE.Group>(null!)
  const dieRef = useRef<THREE.Group>(null!)
  const macrosRef = useRef<THREE.Group>(null!)
  const metalRef = useRef<THREE.Group>(null!)
  const cageRef = useRef<THREE.Group>(null!)
  const scanBeamRef = useRef<THREE.Mesh>(null!)
  const scroll = useScroll()

  const isWireframe = viewMode === 'gdsii'

  // Perimeter IC pins & gold bond wires (10 per side)
  const pins = useMemo(() => {
    const list: { pos: [number, number, number]; wirePos: [number, number, number]; rotY: number }[] = []
    const countPerSide = 10
    const span = 1.92
    const edge = 1.24
    const wireEdge = 1.05
    for (let i = 0; i < countPerSide; i++) {
      const t = -span / 2 + (i / (countPerSide - 1)) * span
      list.push({ pos: [t, 0.02, edge], wirePos: [t, 0.08, wireEdge], rotY: 0 })
      list.push({ pos: [t, 0.02, -edge], wirePos: [t, 0.08, -wireEdge], rotY: 0 })
      list.push({ pos: [edge, 0.02, t], wirePos: [wireEdge, 0.08, t], rotY: Math.PI / 2 })
      list.push({ pos: [-edge, 0.02, t], wirePos: [-wireEdge, 0.08, t], rotY: Math.PI / 2 })
    }
    return list
  }, [])

  // BGA Solder Balls under the substrate (6x6 grid)
  const bgaBalls = useMemo(() => {
    const balls: [number, number, number][] = []
    const grid = 6
    const span = 2.0
    for (let r = 0; r < grid; r++) {
      for (let c = 0; c < grid; c++) {
        // Leave center cavity open for decoupling caps
        if (r >= 2 && r <= 3 && c >= 2 && c <= 3) continue
        const x = -span / 2 + (r / (grid - 1)) * span
        const z = -span / 2 + (c / (grid - 1)) * span
        balls.push([x, -0.08, z])
      }
    }
    return balls
  }, [])

  // Metal routing tracks (M1 horizontal, M2 vertical)
  const metalTracks = useMemo(() => [-0.68, -0.42, -0.16, 0.16, 0.42, 0.68], [])

  useFrame(({ clock }, delta) => {
    if (!socRef.current) return
    const t = clock.getElapsedTime()
    const offset = scroll.offset

    // Base isometric tilt + smooth scroll-driven rotation
    socRef.current.rotation.x = 0.56 + Math.sin(offset * Math.PI * 2) * 0.24 + Math.sin(t * 0.35) * 0.05
    socRef.current.rotation.y = offset * Math.PI * 2.5 + t * 0.16
    socRef.current.rotation.z = Math.cos(offset * Math.PI) * 0.12

    // Sweep DRC/LVS laser scanner beam across the die
    if (scanBeamRef.current) {
      scanBeamRef.current.position.z = Math.sin(t * 1.1) * 0.85
    }

    // Exploded view layer separation
    const explodeFactor =
      viewMode === 'exploded'
        ? 1
        : viewMode === 'gdsii'
          ? 0.45 + Math.sin(offset * Math.PI) * 0.25
          : Math.sin(offset * Math.PI) * 0.12
    const lerpSpeed = 5 * delta

    if (substrateRef.current) {
      substrateRef.current.position.y = THREE.MathUtils.lerp(
        substrateRef.current.position.y,
        -0.08 - explodeFactor * 0.52,
        lerpSpeed,
      )
    }
    if (dieRef.current) {
      dieRef.current.position.y = THREE.MathUtils.lerp(
        dieRef.current.position.y,
        0.02 - explodeFactor * 0.14,
        lerpSpeed,
      )
    }
    if (macrosRef.current) {
      macrosRef.current.position.y = THREE.MathUtils.lerp(
        macrosRef.current.position.y,
        0.09 + explodeFactor * 0.24,
        lerpSpeed,
      )
    }
    if (metalRef.current) {
      metalRef.current.position.y = THREE.MathUtils.lerp(
        metalRef.current.position.y,
        0.18 + explodeFactor * 0.62,
        lerpSpeed,
      )
    }
    if (cageRef.current) {
      cageRef.current.position.y = THREE.MathUtils.lerp(
        cageRef.current.position.y,
        0.28 + explodeFactor * 0.98,
        lerpSpeed,
      )
    }
  })

  return (
    <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.35}>
      <group ref={socRef} scale={1.08}>
        {/* LAYER 1: IC Package Substrate, BGA Balls, Gold Pins & Corner Fiducials */}
        <group ref={substrateRef}>
          <mesh>
            <boxGeometry args={[2.58, 0.1, 2.58]} />
            <meshStandardMaterial
              color="#0b1528"
              emissive="#0f172a"
              roughness={0.38}
              metalness={0.78}
              wireframe={isWireframe}
            />
          </mesh>
          {/* Substrate perimeter trace */}
          <mesh position={[0, 0.052, 0]}>
            <boxGeometry args={[2.42, 0.006, 2.42]} />
            <meshStandardMaterial
              color="#1e293b"
              emissive="#3b82f6"
              emissiveIntensity={0.28}
              wireframe
            />
          </mesh>
          {/* Corner Fiducial Alignment Rings */}
          {[
            [-1.12, 0.056, -1.12],
            [1.12, 0.056, -1.12],
            [-1.12, 0.056, 1.12],
            [1.12, 0.056, 1.12],
          ].map((pos, idx) => (
            <mesh key={idx} position={pos as [number, number, number]} rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[0.04, 0.07, 16]} />
              <meshStandardMaterial
                color="#fbbf24"
                emissive="#f59e0b"
                emissiveIntensity={0.6}
                side={THREE.DoubleSide}
              />
            </mesh>
          ))}
          {/* Gold QFP Perimeter Leads & Bond Wires */}
          {pins.map((pin, idx) => (
            <group key={idx}>
              <mesh position={pin.pos} rotation={[0, pin.rotY, 0]}>
                <boxGeometry args={[0.055, 0.04, 0.2]} />
                <meshStandardMaterial
                  color="#fbbf24"
                  emissive="#b45309"
                  emissiveIntensity={0.4}
                  roughness={0.2}
                  metalness={0.95}
                  wireframe={isWireframe}
                />
              </mesh>
              <mesh position={pin.wirePos} rotation={[0, pin.rotY, 0]}>
                <boxGeometry args={[0.012, 0.012, 0.22]} />
                <meshStandardMaterial
                  color="#fde68a"
                  emissive="#f59e0b"
                  emissiveIntensity={0.5}
                />
              </mesh>
            </group>
          ))}
          {/* BGA Solder Ball Grid under substrate */}
          {!degraded &&
            bgaBalls.map((pos, idx) => (
              <mesh key={idx} position={pos}>
                <sphereGeometry args={[0.045, 8, 8]} />
                <meshStandardMaterial
                  color="#cbd5e1"
                  metalness={0.95}
                  roughness={0.15}
                  wireframe={isWireframe}
                />
              </mesh>
            ))}
        </group>

        {/* LAYER 2: Silicon Die */}
        <group ref={dieRef}>
          <mesh>
            <boxGeometry args={[1.88, 0.07, 1.88]} />
            <meshStandardMaterial
              color="#0f172a"
              emissive="#1e1b4b"
              emissiveIntensity={0.55}
              roughness={0.12}
              metalness={0.92}
              wireframe={isWireframe}
            />
          </mesh>
          {/* Die Seal Ring */}
          <mesh position={[0, 0.038, 0]}>
            <boxGeometry args={[1.8, 0.008, 1.8]} />
            <meshStandardMaterial
              color="#38bdf8"
              emissive="#0284c7"
              emissiveIntensity={0.85}
              wireframe
            />
          </mesh>
          {/* Sweeping DRC/LVS Laser Scanner */}
          <mesh ref={scanBeamRef} position={[0, 0.046, 0]}>
            <boxGeometry args={[1.82, 0.006, 0.022]} />
            <meshStandardMaterial
              color="#67e8f9"
              emissive="#22d3ee"
              emissiveIntensity={1.8}
              toneMapped={false}
              transparent
              opacity={0.75}
            />
          </mesh>
        </group>

        {/* LAYER 3: Floorplan IP Macros + Sub-cell FinFET Ribs */}
        <group ref={macrosRef}>
          {IP_MACROS.map((m, idx) => {
            const isHighlighted = activeMacroIndex === idx
            return (
              <group key={m.id} position={[m.pos[0], 0, m.pos[1]]}>
                <mesh scale={isHighlighted ? 1.06 : 1}>
                  <boxGeometry args={m.size} />
                  <meshStandardMaterial
                    color={m.color}
                    emissive={m.emissive}
                    emissiveIntensity={isHighlighted ? 1.35 : isWireframe ? 0.9 : 0.48}
                    roughness={0.22}
                    metalness={0.85}
                    transparent
                    opacity={isWireframe ? 0.9 : 0.9}
                    wireframe={isWireframe}
                  />
                </mesh>
                {/* Micro-architecture cell array cap */}
                <mesh position={[0, m.size[1] / 2 + 0.004, 0]}>
                  <boxGeometry args={[m.size[0] * 0.88, 0.004, m.size[2] * 0.88]} />
                  <meshStandardMaterial
                    color={m.emissive}
                    emissive={m.emissive}
                    emissiveIntensity={isHighlighted ? 1.5 : 0.65}
                    wireframe
                  />
                </mesh>
              </group>
            )
          })}
        </group>

        {/* LAYER 4: Metal Interconnect Grid (M1-M4), H-Tree CTS & Signal Pulses */}
        <group ref={metalRef}>
          <ClockHTree isWireframe={isWireframe} />
          {metalTracks.map((coord, idx) => (
            <group key={idx}>
              <mesh position={[0, 0, coord]}>
                <boxGeometry args={[1.72, 0.008, 0.012]} />
                <meshStandardMaterial
                  color="#38bdf8"
                  emissive="#0ea5e9"
                  emissiveIntensity={0.65}
                  transparent
                  opacity={0.55}
                />
              </mesh>
              <mesh position={[coord, 0.015, 0]}>
                <boxGeometry args={[0.012, 0.008, 1.72]} />
                <meshStandardMaterial
                  color="#a78bfa"
                  emissive="#7c3aed"
                  emissiveIntensity={0.65}
                  transparent
                  opacity={0.55}
                />
              </mesh>
            </group>
          ))}
          <SignalPulses degraded={degraded} layerY={0.01} />
        </group>

        {/* LAYER 5: Sculpted Chamfered Heatspreader Frame (IHS Bezel) */}
        <group ref={cageRef}>
          {/* Outer IHS Frame */}
          <mesh>
            <boxGeometry args={[2.14, 0.035, 2.14]} />
            <meshStandardMaterial
              color="#818cf8"
              emissive="#4f46e5"
              emissiveIntensity={0.55}
              wireframe
              transparent
              opacity={0.48}
            />
          </mesh>
          {/* Corner Heatsink Brackets */}
          {[
            [-0.95, 0.02, -0.95],
            [0.95, 0.02, -0.95],
            [-0.95, 0.02, 0.95],
            [0.95, 0.02, 0.95],
          ].map((pos, idx) => (
            <mesh key={idx} position={pos as [number, number, number]}>
              <boxGeometry args={[0.18, 0.045, 0.18]} />
              <meshStandardMaterial
                color="#38bdf8"
                emissive="#0284c7"
                emissiveIntensity={0.5}
                metalness={0.9}
                roughness={0.2}
                wireframe={isWireframe}
              />
            </mesh>
          ))}
        </group>
      </group>
    </Float>
  )
}

/* ---------- Composed Export ---------- */
export default function FloatingModel({
  degraded = false,
  viewMode = 'assembled',
  activeMacroIndex = null,
}: FloatingModelProps) {
  const groupRef = useRef<THREE.Group>(null!)
  const scroll = useScroll()
  const { viewport } = useThree()

  useFrame((_, delta) => {
    if (!groupRef.current) return
    const offset = scroll.offset
    const isMobile = viewport.width < 7

    let targetX: number
    let targetScale: number

    if (isMobile) {
      targetX = 0
      targetScale = 0.62
    } else {
      targetScale = 1.0
      const shiftDist = viewport.width * 0.16
      targetX = -shiftDist

      if (offset >= 0.0 && offset < 1.0) {
        const keyframes = [
          { offset: 0.0, x: -shiftDist },
          { offset: 1 / 9, x: shiftDist },
          { offset: 2 / 9, x: -shiftDist },
          { offset: 3 / 9, x: shiftDist },
          { offset: 4 / 9, x: -shiftDist },
          { offset: 5 / 9, x: -shiftDist },
          { offset: 6 / 9, x: shiftDist },
          { offset: 7 / 9, x: -shiftDist },
          { offset: 8 / 9, x: shiftDist },
          { offset: 1.0, x: -shiftDist },
        ]
        for (let i = 0; i < keyframes.length - 1; i++) {
          const k1 = keyframes[i]
          const k2 = keyframes[i + 1]
          if (offset >= k1.offset && offset <= k2.offset) {
            const t = (offset - k1.offset) / (k2.offset - k1.offset)
            const smoothT = t * t * (3 - 2 * t)
            targetX = THREE.MathUtils.lerp(k1.x, k2.x, smoothT)
            break
          }
        }
      }
    }

    groupRef.current.position.x = THREE.MathUtils.lerp(
      groupRef.current.position.x,
      targetX,
      6 * delta,
    )

    const currentScale = groupRef.current.scale.x
    const newScale = THREE.MathUtils.lerp(currentScale, targetScale, 4 * delta)
    groupRef.current.scale.set(newScale, newScale, newScale)
  })

  return (
    <group ref={groupRef}>
      <SiliconSocModel
        degraded={degraded}
        viewMode={viewMode}
        activeMacroIndex={activeMacroIndex}
      />
      <WaferParticles degraded={degraded} />
    </group>
  )
}
