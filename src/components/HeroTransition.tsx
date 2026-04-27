'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Coffee, Wind, Flame, SunMedium } from 'lucide-react';

export default function HeroTransition() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [150, -150]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-80, 180]);
  const y3 = useTransform(scrollYProgress, [0, 1], [200, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.4, 0.6, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 1.05]);

  return (
    <section ref={containerRef} style={{ 
      minHeight: '130vh', 
      position: 'relative', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      overflow: 'hidden'
    }}>
      {/* Floating Elements (Parallax) */}
      <motion.div style={{ position: 'absolute', top: '15%', left: '10%', y: y1 }} className="glass-panel">
        <div style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(196, 154, 108, 0.15)', padding: '0.8rem', borderRadius: '50%' }}>
            <Coffee color="var(--accent-brown)" size={24} />
          </div>
          <div>
            <h4 style={{ fontSize: '1.1rem', color: 'var(--text-primary)', marginBottom: '0.2rem' }}>Single Origin</h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Ethically sourced beans</p>
          </div>
        </div>
      </motion.div>

      <motion.div style={{ position: 'absolute', top: '65%', right: '8%', y: y2 }} className="glass-panel">
        <div style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(74, 52, 36, 0.1)', padding: '0.8rem', borderRadius: '50%' }}>
            <Flame color="var(--accent-gold)" size={24} />
          </div>
          <div>
            <h4 style={{ fontSize: '1.1rem', color: 'var(--text-primary)', marginBottom: '0.2rem' }}>Slow Roasted</h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Perfect flavor profiles</p>
          </div>
        </div>
      </motion.div>

      <motion.div style={{ position: 'absolute', bottom: '20%', left: '15%', y: y3 }} className="glass-panel">
        <div style={{ padding: '1.2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(196, 154, 108, 0.1)', padding: '0.6rem', borderRadius: '50%' }}>
            <Wind color="var(--accent-brown)" size={20} />
          </div>
          <span style={{ fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: 500 }}>Rich Aroma</span>
        </div>
      </motion.div>

      <motion.div style={{ position: 'absolute', top: '25%', right: '20%', y: y1, scale: 0.8 }} className="glass-panel">
        <div style={{ padding: '1rem' }}>
          <SunMedium color="var(--accent-gold)" size={28} />
        </div>
      </motion.div>

      {/* Main Text Content */}
      <motion.div 
        style={{ opacity, scale, textAlign: 'center', zIndex: 10, maxWidth: '850px', padding: '0 2rem' }}
      >
        <p style={{ color: 'var(--accent-gold)', letterSpacing: '0.2em', textTransform: 'uppercase', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
          The Sensory Experience
        </p>
        <h2 style={{ 
          fontSize: 'clamp(2.2rem, 5vw, 4.5rem)', 
          color: 'var(--text-primary)',
          lineHeight: 1.15,
          marginBottom: '2rem'
        }}>
          Every cup tells a story of <br />
          <span style={{ fontStyle: 'italic', color: 'var(--accent-brown)' }}>passion, precision, and warmth.</span>
        </h2>
        <p style={{
          fontSize: 'clamp(1rem, 2vw, 1.2rem)',
          color: 'var(--text-secondary)',
          lineHeight: 1.8,
          maxWidth: '650px',
          margin: '0 auto'
        }}>
          From the sound of the grinder to the intricate latte art, we obsess over the details. Let the rich aroma guide you into a state of pure relaxation.
        </p>
      </motion.div>
    </section>
  );
}
