'use client';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Html, Environment, Sparkles } from '@react-three/drei';
import { useRef, useState, useEffect } from 'react';
import * as THREE from 'three';

// A reusable 3D item with HTML overlay
function SceneObject({ position, title, subtitle, image, isLast = false, isMobile = false }: { position: [number, number, number], title: string, subtitle: string, image?: string, isLast?: boolean, isMobile?: boolean }) {
  const group = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  // Adjust position for mobile (bring closer to center X)
  const adjustedPosition: [number, number, number] = isMobile 
    ? [position[0] * 0.3, position[1], position[2]] 
    : position;

  // Adjust geometry sizes for mobile
  const geoArgs: [number, number] = isMobile ? [1, 1] : [1.5, 2];
  const planeArgs: [number, number] = isMobile ? [2, 2.66] : [3, 4];
  
  return (
    <group position={adjustedPosition} ref={group}>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
        <mesh 
          onPointerOver={() => setHovered(true)} 
          onPointerOut={() => setHovered(false)}
          scale={hovered ? 1.05 : 1}
        >
          {/* Main geometric focus object */}
          <icosahedronGeometry args={geoArgs} />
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
        position={isMobile ? [0, -1.5, 0] : [2, 1, 0]} 
        center 
        distanceFactor={isMobile ? 8 : 10}
        occlude="blending"
        transform
        sprite
      >
        <div style={{
          background: 'rgba(28, 20, 15, 0.7)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(196, 154, 108, 0.3)',
          padding: isMobile ? '1.5rem' : '2rem',
          borderRadius: '20px',
          color: '#f8f5f0',
          width: isMobile ? '280px' : '350px',
          opacity: hovered ? 1 : 0.8,
          transform: hovered && !isMobile ? 'scale(1.05)' : 'scale(1)',
          transition: 'all 0.4s ease',
          pointerEvents: isLast ? 'auto' : 'none'
        }}>
          <h2 style={{ fontSize: isMobile ? '2rem' : '2.5rem', fontFamily: "'Playfair Display', serif", marginBottom: '0.5rem', color: '#c49a6c' }}>{title}</h2>
          <p style={{ fontSize: isMobile ? '0.9rem' : '1rem', lineHeight: 1.6, color: '#eee9df' }}>{subtitle}</p>
        </div>
      </Html>
      
      {/* 3D background Image panel behind the object */}
      {image && (
        <mesh position={isMobile ? [0, 0, -2] : [-3, -1, -2]} rotation={[0, isMobile ? 0 : 0.2, -0.1]}>
          <planeGeometry args={planeArgs} />
          <meshBasicMaterial color="#1a110a" />
          <Html transform position={[0,0,0.01]} center distanceFactor={isMobile ? 8 : 10}>
            <div style={{ 
              width: isMobile ? '200px' : '300px', 
              height: isMobile ? '266px' : '400px', 
              overflow: 'hidden', 
              borderRadius: '10px', 
              opacity: 0.6 
            }}>
              <img src={image} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </Html>
        </mesh>
      )}
    </group>
  );
}

// Camera controller that maps scroll to Z-axis position
function CameraController({ isMobile }: { isMobile: boolean }) {
  const { camera } = useThree();
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    // Adjust FOV for mobile to fit more into the screen vertically
    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov = isMobile ? 80 : 60;
      camera.updateProjectionMatrix();
    }
    
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const animationEndScrollY = window.innerHeight * 3;
      const progress = Math.min(Math.max(scrollY / animationEndScrollY, 0), 1);
      setScrollProgress(progress);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [camera, isMobile]);

  useFrame(() => {
    const targetZ = 10 - (scrollProgress * 55);
    // Reduce lateral camera sway on mobile so things don't go off-screen
    const swayMultiplier = isMobile ? 0.5 : 2;
    const targetX = Math.sin(scrollProgress * Math.PI * 2) * swayMultiplier;
    const targetY = Math.cos(scrollProgress * Math.PI * 4) * (swayMultiplier / 2);

    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.05);
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.05);
    
    const lookAtZ = targetZ - 10;
    camera.lookAt(targetX * 0.5, targetY * 0.5, lookAtZ);
  });

  return null;
}

export default function SpatialScene() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 0, background: '#0a0705' }}>
      <Canvas camera={{ position: [0, 0, 10], fov: 60 }} dpr={[1, 2]}>
        <color attach="background" args={['#0a0705']} />
        <fog attach="fog" args={['#0a0705', 5, 25]} />
        
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={2} color="#c49a6c" />
        <pointLight position={[0, 0, -20]} intensity={5} color="#c49a6c" distance={30} />
        
        <CameraController isMobile={isMobile} />
        
        <Sparkles count={800} scale={[20, 15, 60]} position={[0, 0, -20]} size={isMobile ? 1.5 : 2} speed={0.4} color="#c49a6c" opacity={0.4} />

        <SceneObject 
          position={[0, 0, 0]} 
          title="The Sensory Void" 
          subtitle="Scroll to drift forward. There are no pages here, only space."
          isMobile={isMobile}
        />

        <SceneObject 
          position={[-3, 2, -12]} 
          title="Liquid Gold" 
          subtitle="Interact with the floating artifacts to discover our artisan roasts."
          image="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=600&q=80"
          isMobile={isMobile}
        />

        <SceneObject 
          position={[4, -1, -24]} 
          title="Atmosphere" 
          subtitle="Hovering in the dark, bathed in warmth. We roast slow, very slow."
          image="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=600&q=80"
          isMobile={isMobile}
        />

        <SceneObject 
          position={[0, 0, -36]} 
          title="The Core" 
          subtitle="You've reached the heart of the roastery. Step inside."
          image="https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=600&q=80"
          isLast={true}
          isMobile={isMobile}
        />

      </Canvas>
    </div>
  );
}

