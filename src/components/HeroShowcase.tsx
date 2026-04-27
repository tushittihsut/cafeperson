'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';

const showcaseItems = [
  {
    title: "Artisan Lattes",
    desc: "Silky steamed milk poured over rich espresso, featuring seasonal homemade syrups.",
    image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80",
    depth: 0,
    offset: -15
  },
  {
    title: "Signature Pour Over",
    desc: "Slow-brewed to perfection, highlighting the bright, nuanced notes of our single-origin roasts.",
    image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=800&q=80",
    depth: 80,
    offset: 5
  },
  {
    title: "Fresh Pastries",
    desc: "Baked in-house every morning. Flaky croissants and decadent tarts to complement your brew.",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
    depth: 160,
    offset: 25
  }
];

export default function HeroShowcase() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const rotateX = useTransform(scrollYProgress, [0, 1], [10, -15]);
  const zOffset = useTransform(scrollYProgress, [0, 1], [-300, 300]);

  return (
    <section ref={containerRef} id="menu" style={{ 
      minHeight: '130vh', 
      position: 'relative',
      padding: '8rem 0',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      perspective: '1200px'
    }}>
      <div className="container" style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <motion.p 
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          style={{ color: 'var(--accent-gold)', letterSpacing: '0.2em', textTransform: 'uppercase', fontSize: '0.85rem', marginBottom: '1rem' }}
        >
          Curated Menu
        </motion.p>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)', color: 'var(--text-primary)' }}
        >
          The <span style={{ fontStyle: 'italic', color: 'var(--accent-brown)' }}>Collection</span>
        </motion.h2>
      </div>

      <motion.div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        gap: '2rem', 
        width: '100%',
        maxWidth: '1200px',
        padding: '0 2rem',
        rotateX,
        z: zOffset,
        transformStyle: 'preserve-3d'
      }}>
        {showcaseItems.map((item, idx) => (
          <motion.div 
            key={idx}
            className="glass-panel interactive"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: idx * 0.2 }}
            style={{ 
              flex: 1,
              minWidth: '300px',
              padding: '1.5rem',
              display: 'flex',
              flexDirection: 'column',
              transform: `translateZ(${item.depth}px) translateY(${item.offset}%)`,
              transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.5s ease',
              boxShadow: '0 10px 40px rgba(0,0,0,0.05)',
              background: 'rgba(255, 255, 255, 0.6)'
            }}
            whileHover={{
              transform: `translateZ(${item.depth + 40}px) translateY(${item.offset - 2}%) scale(1.02)`,
              boxShadow: '0 20px 50px rgba(44, 30, 22, 0.1)'
            }}
          >
            <div style={{ 
              width: '100%', 
              height: '260px', 
              borderRadius: '16px', 
              overflow: 'hidden',
              marginBottom: '1.5rem'
            }}>
              <img 
                src={item.image} 
                alt={item.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <h3 style={{ fontSize: '1.5rem', color: 'var(--text-primary)', marginBottom: '0.8rem' }}>
              {item.title}
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '2rem', flex: 1 }}>
              {item.desc}
            </p>
            <div style={{ 
              display: 'flex', alignItems: 'center', gap: '0.5rem', 
              color: 'var(--accent-brown)', fontWeight: 600, fontSize: '0.9rem',
              marginTop: 'auto', textTransform: 'uppercase', letterSpacing: '0.05em'
            }}>
              View Details <ArrowRight size={16} />
            </div>
          </motion.div>
        ))}
      </motion.div>
      
      <style>{`
        @media (max-width: 900px) {
          section#menu > div:last-child {
            flex-direction: column;
            align-items: center;
            transform: none !important;
          }
          section#menu > div:last-child > div {
            transform: none !important;
            width: 100%;
            max-width: 400px;
          }
        }
      `}</style>
    </section>
  );
}
