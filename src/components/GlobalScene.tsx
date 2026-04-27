'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment, ContactShadows } from '@react-three/drei';
import { useRef, useState, useEffect } from 'react';
import * as THREE from 'three';

function CoffeeBean({ index, offset }: { index: number, offset: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  
  useEffect(() => {
    const handleScroll = () => {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      setScrollProgress(window.scrollY / maxScroll);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    // Initial call
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    
    const time = state.clock.getElapsedTime();
    
    // Smooth scroll interpolation
    const currentY = meshRef.current.position.y;
    
    // Base positions based on scroll
    let targetX = 0;
    let targetY = 0;
    let targetZ = 0;

    if (scrollProgress < 0.2) {
      // Hero: centered, floating around
      targetX = (index - 1) * 2;
      targetY = 0;
      targetZ = index === 1 ? 1 : -2;
    } else if (scrollProgress < 0.5) {
      // About/Menu: moved to right
      targetX = 2 + (index * 0.5);
      targetY = 2 - index;
      targetZ = -1 - index;
    } else if (scrollProgress < 0.8) {
      // Gallery/Reviews: moved left
      targetX = -2 - (index * 0.5);
      targetY = -1 + (index * 0.5);
      targetZ = -3 + index;
    } else {
      // CTA: centered again
      targetX = (index - 1) * 1.5;
      targetY = 1 - index * 0.5;
      targetZ = index === 1 ? 0 : -2;
    }

    // Add some continuous floating offset based on time and scroll
    const floatY = Math.sin(time * 0.5 + offset) * 0.5;
    const floatX = Math.cos(time * 0.3 + offset) * 0.3;

    // Apply smooth interpolation
    meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, targetX + floatX, 0.03);
    meshRef.current.position.y = THREE.MathUtils.lerp(currentY, targetY + floatY, 0.03);
    meshRef.current.position.z = THREE.MathUtils.lerp(meshRef.current.position.z, targetZ, 0.03);
    
    // Rotate constantly
    meshRef.current.rotation.y += delta * (0.1 + index * 0.05);
    meshRef.current.rotation.x += delta * (0.05 + index * 0.02);
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} scale={[0.6, 0.8, 0.4]}>
        {/* Abstract bean shape using a sphere stretched via scale */}
        <sphereGeometry args={[1, 32, 32]} />
        <meshPhysicalMaterial 
          color="#4a3424" 
          envMapIntensity={1} 
          clearcoat={0.3} 
          clearcoatRoughness={0.2} 
          metalness={0.1}
          roughness={0.6}
        />
        {/* The crevice of the coffee bean */}
        <mesh position={[0, 0, 0.9]} scale={[0.1, 1.8, 0.2]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#2c1e16" />
        </mesh>
      </mesh>
    </Float>
  );
}

export default function GlobalScene() {
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1, pointerEvents: 'none' }}>
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 2]}>
        <ambientLight intensity={1.2} color="#ffffff" />
        <directionalLight position={[10, 10, 5]} intensity={1.5} color="#c49a6c" />
        <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#eee9df" />
        
        <CoffeeBean index={0} offset={0} />
        <CoffeeBean index={1} offset={Math.PI * 0.6} />
        <CoffeeBean index={2} offset={Math.PI * 1.2} />
        
        <ContactShadows position={[0, -3, 0]} opacity={0.3} scale={15} blur={2.5} far={4} color="#4a3424" />
        <Environment preset="studio" />
      </Canvas>
    </div>
  );
}
