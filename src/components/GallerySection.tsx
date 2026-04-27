'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const images = [
  "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=800&q=80"
];

export default function GallerySection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-50, 150]);
  const y3 = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section id="gallery" ref={containerRef} style={{ padding: '8rem 0', position: 'relative', overflow: 'hidden' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <motion.p 
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            style={{ color: 'var(--accent-gold)', letterSpacing: '0.2em', textTransform: 'uppercase', fontSize: '0.85rem', marginBottom: '1rem' }}
          >
            The Ambience
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)', color: 'var(--text-primary)' }}
          >
            Our <span style={{ fontStyle: 'italic', color: 'var(--accent-brown)' }}>Sanctuary</span>
          </motion.h2>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(3, 1fr)', 
          gap: 'clamp(1rem, 3vw, 2rem)',
          minHeight: '60vh',
          alignItems: 'center'
        }}>
          <motion.div style={{ y: y1, borderRadius: '24px', overflow: 'hidden', height: '60%' }}>
            <img src={images[0]} alt="Cafe" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </motion.div>
          <motion.div style={{ y: y2, borderRadius: '24px', overflow: 'hidden', height: '90%' }}>
            <img src={images[1]} alt="Cafe" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </motion.div>
          <motion.div style={{ y: y3, borderRadius: '24px', overflow: 'hidden', height: '70%' }}>
            <img src={images[2]} alt="Cafe" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </motion.div>
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          #gallery > div > div:last-child {
            display: flex;
            flex-direction: column;
            align-items: center;
          }
          #gallery > div > div:last-child > div {
            width: 100%;
            height: 300px !important;
            transform: none !important;
          }
        }
      `}</style>
    </section>
  );
}
