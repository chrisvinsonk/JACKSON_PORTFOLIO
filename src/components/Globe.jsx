import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Stars } from '@react-three/drei'
import * as THREE from 'three'

function GlobeMesh() {
  const ref = useRef()
  const points = useMemo(()=>{
    const pts=[]
    for(let i=0;i<200;i++){
      const phi=Math.acos(2*Math.random()-1)
      const theta=2*Math.PI*Math.random()
      const r=1.5
      pts.push(new THREE.Vector3(r*Math.sin(phi)*Math.cos(theta), r*Math.cos(phi), r*Math.sin(phi)*Math.sin(theta)))
    }
    return pts
  },[])
  useFrame((_,d)=>{ if(ref.current) ref.current.rotation.y += d*0.15 })
  return (
    <group ref={ref}>
      <mesh>
        <sphereGeometry args={[1.5,64,64]} />
        <meshStandardMaterial color="#10243A" wireframe transparent opacity={0.15} />
      </mesh>
      {points.map((p,i)=>(
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.02,8,8]} />
          <meshBasicMaterial color={i%5===0?'#57DCEB':'#367BFF'} />
        </mesh>
      ))}
    </group>
  )
}

export default function Globe() {
  return (
    <Canvas camera={{position:[0,0,4],fov:50}} style={{height:'100%',width:'100%'}}>
      <ambientLight intensity={0.4} />
      <pointLight position={[5,5,5]} color="#367BFF" intensity={2} />
      <pointLight position={[-5,-5,-5]} color="#57DCEB" intensity={1.5} />
      <GlobeMesh />
      <Stars radius={50} depth={50} count={1000} factor={2} saturation={0} fade speed={0.5} />
    </Canvas>
  )
}