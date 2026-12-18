import { useEffect, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import { useGLTF, Float, Environment, Lightformer, Center } from "@react-three/drei"
import * as THREE from "three"

export function Logo3DModel() {
  const { scene } = useGLTF("/3D models/logo3dmodel.glb")
  const modelRef = useRef<THREE.Group>(null)

  useEffect(() => {
    scene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.castShadow = true
        child.receiveShadow = true
        if (child.material && "metalness" in child.material) {
          child.material.metalness = 0.9
          child.material.roughness = 0.1
          child.material.envMapIntensity = 2
        }
      }
    })
  }, [scene])

  useFrame((state) => {
    if (!modelRef.current) return
    modelRef.current.rotation.y = state.clock.getElapsedTime() * 0.8
  })

  return (
    <Center>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <primitive 
          ref={modelRef} 
          object={scene} 
          scale={2.5} 
          rotation={[0, 0, 0]}
        />
      </Float>
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={2} color="#3dd6f5" position={[4, 4, 4]} scale={[5, 5, 1]} />
        <Lightformer form="rect" intensity={1.5} color="#6040ff" position={[-4, -2, 3]} scale={[5, 5, 1]} />
      </Environment>
    </Center>
  )
}

useGLTF.preload("/3D models/logo3dmodel.glb")
