'use client';
import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import CustomCursor from '@/components/CustomCursor';
import SpatialScene from '@/components/SpatialScene';
import Navbar from '@/components/Navbar';
import AboutSection from '@/components/AboutSection';
import MenuSection from '@/components/MenuSection';
import GallerySection from '@/components/GallerySection';
import ReviewsSection from '@/components/ReviewsSection';
import ReservationSection from '@/components/ReservationSection';
import CTASection from '@/components/CTASection';

export default function Home() {
  const { scrollY } = useScroll();
  const [vh, setVh] = useState(1000);

  useEffect(() => {
    setVh(window.innerHeight);
    const handleResize = () => setVh(window.innerHeight);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Between 300vh and 400vh, the element naturally moves from y=100vh to y=0vh relative to the screen.
  // By applying a counter-translation from -100vh to 0vh, we pin it exactly to the top of the screen.
  const yOffset = useTransform(scrollY, [vh * 3, vh * 4], ['-100vh', '0vh'], { clamp: true });
  
  // During this pinned phase, we scale it and fade it in from the center of the screen
  const scale = useTransform(scrollY, [vh * 3, vh * 4], [0.05, 1], { clamp: true });
  const opacity = useTransform(scrollY, [vh * 3, vh * 4], [0, 1], { clamp: true });

  return (
    <main style={{ position: 'relative' }}>
      <CustomCursor />
      
      {/* 3D Scene stays permanently in the background */}
      <SpatialScene />
      
      {/* 400vh spacer acts as the 3D travel track */}
      <div style={{ height: '400vh', width: '100%', position: 'relative', zIndex: -10 }} />
      
      {/* Overlay UI for the 3D section */}
      <motion.div 
        style={{ position: 'fixed', top: '2rem', left: '3rem', zIndex: 100, mixBlendMode: 'difference', pointerEvents: 'none' }}
        animate={{ opacity: 1 }}
      >
        <h1 style={{ color: '#fff', fontSize: '1.2rem', fontFamily: "'Playfair Display', serif", fontWeight: 600, letterSpacing: '0.1em' }}>
          LUMINA
        </h1>
        <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem', marginTop: '0.2rem', textTransform: 'uppercase', letterSpacing: '0.2em' }}>
          Spatial Experience
        </div>
      </motion.div>
      
      {/* Cinematic Zoom-in Container */}
      <motion.div 
        style={{ 
          position: 'relative', 
          zIndex: 10, 
          background: 'var(--bg-primary)', 
          backdropFilter: 'blur(20px)', 
          y: yOffset,
          scale: scale,
          opacity: opacity,
          transformOrigin: '50% 50vh' // Scales exactly from the center of the user's screen
        }}
      >
        <Navbar />
        <div style={{ paddingTop: '4rem' }}>
          <AboutSection />
          <MenuSection />
          <GallerySection />
          <ReviewsSection />
          <ReservationSection />
          <CTASection />
        </div>
      </motion.div>
    </main>
  );
}
