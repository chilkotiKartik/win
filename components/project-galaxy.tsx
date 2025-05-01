"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls"
import { Text } from "@react-three/drei"
import { Canvas, useFrame, useThree } from "@react-three/fiber"

interface ProjectGalaxyProps {
  projects: {
    id: string
    title: string
    description: string
    tags: string[]
    contributors: number
    xp: number
    progress: number
  }[]
  onProjectClick?: (project: any) => void
}

function ProjectSphere({ project, position, color, onProjectClick }: any) {
  const sphereRef = useRef<THREE.Mesh>(null)
  const hovered = useRef(false)
  const { camera } = useThree()

  useFrame((state, delta) => {
    if (sphereRef.current) {
      sphereRef.current.rotation.x += delta * 0.1
      sphereRef.current.rotation.y += delta * 0.15

      if (hovered.current) {
        sphereRef.current.scale.set(1.1, 1.1, 1.1)
      } else {
        sphereRef.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.1)
      }
    }
  })

  const handleClick = () => {
    if (onProjectClick) {
      onProjectClick(project)
    }
  }

  return (
    <group position={position}>
      <mesh
        ref={sphereRef}
        onPointerOver={() => (hovered.current = true)}
        onPointerOut={() => (hovered.current = false)}
        onClick={handleClick}
      >
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} roughness={0.4} metalness={0.8} />
      </mesh>

      <Text
        position={[0, -1.5, 0]}
        fontSize={0.3}
        color="white"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.02}
        outlineColor="#000000"
        font="/fonts/Inter-Bold.ttf"
        maxWidth={2}
        textAlign="center"
        lookAt={camera.position}
      >
        {project.title}
      </Text>
    </group>
  )
}

function Galaxy({ projects, onProjectClick }: ProjectGalaxyProps) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.05
    }
  })

  const colors = [
    "#9c27b0", // purple
    "#e91e63", // pink
    "#f44336", // red
    "#ff9800", // orange
    "#2196f3", // blue
  ]

  return (
    <group ref={groupRef}>
      {projects.map((project, index) => {
        // Position projects in a spiral
        const angle = (index * (Math.PI * 2)) / projects.length
        const radius = 8 + index * 0.5
        const x = Math.cos(angle) * radius
        const z = Math.sin(angle) * radius
        const y = ((index % 3) - 1) * 3

        return (
          <ProjectSphere
            key={index}
            project={project}
            position={[x, y, z]}
            color={colors[index % colors.length]}
            onProjectClick={onProjectClick}
          />
        )
      })}
    </group>
  )
}

export function ProjectGalaxy({ projects, onProjectClick }: ProjectGalaxyProps) {
  return (
    <Canvas camera={{ position: [0, 5, 15], fov: 60 }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} />

      <Galaxy projects={projects} onProjectClick={onProjectClick} />

      <OrbitControls enableZoom={true} enablePan={true} enableRotate={true} minDistance={10} maxDistance={30} />

      <Stars />
    </Canvas>
  )
}

function Stars() {
  const starsRef = useRef<THREE.Points>(null)

  useEffect(() => {
    if (!starsRef.current) return

    const geometry = starsRef.current.geometry as THREE.BufferGeometry
    const positions = new Float32Array(2000 * 3)

    for (let i = 0; i < 2000; i++) {
      const i3 = i * 3
      positions[i3] = (Math.random() - 0.5) * 100
      positions[i3 + 1] = (Math.random() - 0.5) * 100
      positions[i3 + 2] = (Math.random() - 0.5) * 100
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3))
  }, [])

  useFrame((state, delta) => {
    if (starsRef.current) {
      starsRef.current.rotation.x += delta * 0.01
      starsRef.current.rotation.y += delta * 0.01
    }
  })

  return (
    <points ref={starsRef}>
      <bufferGeometry />
      <pointsMaterial size={0.1} color="#ffffff" sizeAttenuation={true} />
    </points>
  )
}
