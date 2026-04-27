'use client';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Html, Environment, Text, Sparkles, PresentationControls, ContactShadows } from '@react-three/drei';
import { useRef, useState, useEffect } from 'react';
import * as THREE from 'three';

// A reusable 3D item with HTML overlay
function SceneObject({ position, title, subtitle, image, isLast = false }: { position: [number, number, number], title: string, subtitle: string, image?: string, isLast?: boolean }) {
  const group = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  return (
    <group position={position} ref={group}>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
        <mesh 
          onPointerOver={() => setHovered(true)} 
          onPointerOut={() => setHovered(false)}
          scale={hovered ? 1.05 : 1}
        >
          {/* Main geometric focus object */}
          <icosahedronGeometry args={[1.5, 2]} />
          <meshPhysicalMaterial 
            color={hovered ? "#dcb68c" : "#4a3424"} 
            envMapIntensity={2} 
            clearcoat={1} 
            clearcoatRoughness={0.1}
            roughness={0.3}
            metalness={0.5}
            transmission={0.4}
            thickness={1}
            wireframe={isLast}
          />
        </mesh>
      </Float>

      {/* Floating UI bound to the 3D object */}
      <Html 
        position={[2, 1, 0]} 
        center 
        distanceFactor={10}
        occlude="blending"
        transform
        sprite
      >
        <div style={{
          background: 'rgba(28, 20, 15, 0.7)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(196, 154, 108, 0.3)',
          padding: '2rem',
          borderRadius: '20px',
          color: '#f8f5f0',
          width: '350px',
          opacity: hovered ? 1 : 0.8,
          transform: hovered ? 'scale(1.05)' : 'scale(1)',
          transition: 'all 0.4s ease',
          pointerEvents: isLast ? 'auto' : 'none'
        }}>
          <h2 style={{ fontSize: '2.5rem', fontFamily: "'Playfair Display', serif", marginBottom: '0.5rem', color: '#c49a6c' }}>{title}</h2>
          <p style={{ fontSize: '1rem', lineHeight: 1.6, color: '#eee9df' }}>{subtitle}</p>
        </div>
      </Html>
      
      {/* 3D background Image panel behind the object */}
      {image && (
        <mesh position={[-3, -1, -2]} rotation={[0, 0.2, -0.1]}>
          <planeGeometry args={[3, 4]} />
          <meshBasicMaterial color="#1a110a" />
          <Html transform position={[0,0,0.01]} center distanceFactor={10}>
            <div style={{ width: '300px', height: '400px', overflow: 'hidden', borderRadius: '10px', opacity: 0.6 }}>
              <img src={image} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </Html>
        </mesh>
      )}
    </group>
  );
}

// Camera controller that maps scroll to Z-axis position
function CameraController() {
  const { camera } = useThree();
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      // The spacer is 400vh tall. The next section starts appearing from the bottom of the screen
      // when scrollY reaches 300vh (400vh - 100vh).
      // To finish the 3D zoom completely BEFORE the next part appears, we set the animation end at 300vh.
      const animationEndScrollY = window.innerHeight * 3;
      
      // Clamp progress between 0 and 1
      const progress = Math.min(Math.max(scrollY / animationEndScrollY, 0), 1);
      setScrollProgress(progress);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    // Run once on mount
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useFrame(() => {
    // We travel from Z = 10 (start) down to Z = -45 (end)
    const targetZ = 10 - (scrollProgress * 55);
    
    // Add subtle bobbing / camera sway
    const targetX = Math.sin(scrollProgress * Math.PI * 2) * 2;
    const targetY = Math.cos(scrollProgress * Math.PI * 4) * 1;

    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.05);
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.05);
    
    // Look slightly ahead on the path
    const lookAtZ = targetZ - 10;
    camera.lookAt(targetX * 0.5, targetY * 0.5, lookAtZ);
  });

  return null;
}

export default function SpatialScene() {
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 0, background: '#0a0705' }}>
      <Canvas camera={{ position: [0, 0, 10], fov: 60 }} dpr={[1, 2]}>
        <color attach="background" args={['#0a0705']} />
        <fog attach="fog" args={['#0a0705', 5, 25]} />
        
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={2} color="#c49a6c" />
        <pointLight position={[0, 0, -20]} intensity={5} color="#c49a6c" distance={30} />
        
        <CameraController />
        
        {/* Environmental Particles mapping the whole Z-axis */}
        <Sparkles count={800} scale={[20, 15, 60]} position={[0, 0, -20]} size={2} speed={0.4} color="#c49a6c" opacity={0.4} />

        {/* Floating Space Objects placed at deep Z-intervals */}
        
        {/* Welcome Station */}
        <SceneObject 
          position={[0, 0, 0]} 
          title="The Sensory Void" 
          subtitle="Scroll to drift forward. There are no pages here, only space."
        />

        {/* Menu Cluster */}
        <SceneObject 
          position={[-3, 2, -12]} 
          title="Liquid Gold" 
          subtitle="Interact with the floating artifacts to discover our artisan roasts."
          image="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=600&q=80"
        />

        {/* Ambient Cluster */}
        <SceneObject 
          position={[4, -1, -24]} 
          title="Atmosphere" 
          subtitle="Hovering in the dark, bathed in warmth. We roast slow, very slow."
          image="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=600&q=80"
        />

        {/* Final Origin Cluster */}
        <SceneObject 
          position={[0, 0, -36]} 
          title="The Core" 
          subtitle="You've reached the heart of the roastery. Step inside."
          image="https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=600&q=80"
          isLast={true}
        />

        <Environment preset="night" />
      </Canvas>
    </div>
  );
}
