import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";

function GlowingOrb() {
  const meshRef = useRef(null);
  const ringRef = useRef(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.25;
      meshRef.current.rotation.x = Math.sin(t * 0.4) * 0.2;
      meshRef.current.position.y = Math.sin(t * 0.9) * 0.12;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.18;
      ringRef.current.rotation.x = Math.PI / 3;
    }
  });

  return (
    <group>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.35, 3]} />
        <meshPhysicalMaterial
          color="#312e81"
          emissive="#4f46e5"
          emissiveIntensity={0.35}
          roughness={0.15}
          metalness={0.7}
          clearcoat={1}
          wireframe={false}
        />
      </mesh>
      <mesh ref={ringRef}>
        <torusGeometry args={[2.05, 0.03, 16, 80]} />
        <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={1.2} />
      </mesh>
    </group>
  );
}

export default function Hero3DOrb() {
  return (
    <div className="pointer-events-none absolute inset-0 opacity-45">
      <Canvas camera={{ position: [0, 0, 5.2], fov: 45 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.4} />
        <pointLight position={[4, 4, 4]} intensity={35} color="#38bdf8" />
        <pointLight position={[-4, -3, 2]} intensity={30} color="#a855f7" />
        <GlowingOrb />
      </Canvas>
    </div>
  );
}
