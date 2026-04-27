'use client';
import { motion } from 'framer-motion';

export default function HeroLanding() {
  return (
    <section style={{ 
      height: '100vh', 
      width: '100%', 
      display: 'flex', 
      alignItems: 'center',
      position: 'relative',
      paddingTop: '4rem', // Account for navbar
    }}>
      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <div style={{ maxWidth: '800px' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <span style={{ 
              display: 'inline-block',
              padding: '0.5rem 1.2rem', 
              background: 'rgba(196, 154, 108, 0.15)', 
              color: 'var(--accent-brown)',
              borderRadius: '20px',
              fontSize: '0.85rem',
              fontWeight: 500,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              marginBottom: '1.5rem',
              border: '1px solid rgba(196, 154, 108, 0.2)'
            }}>
              Est. 2026 • Artisanal Roastery
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{ 
              fontSize: 'clamp(3.5rem, 8vw, 6.5rem)', 
              lineHeight: 1.05, 
              color: 'var(--text-primary)',
              marginBottom: '1.5rem',
              letterSpacing: '-0.02em'
            }}
          >
            Crafted <span style={{ fontStyle: 'italic', color: 'var(--accent-gold)' }}>Coffee.</span><br />
            Cozy Moments.
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{ 
              fontSize: 'clamp(1rem, 2.5vw, 1.25rem)', 
              color: 'var(--text-secondary)',
              lineHeight: 1.6,
              marginBottom: '3rem',
              maxWidth: '540px'
            }}
          >
            Step into a sanctuary of warmth and aroma. We meticulously source and roast the finest beans to deliver an unforgettable sensory experience in every cup.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', flexWrap: 'wrap' }}
          >
            <a href="#menu" className="interactive" style={{
              display: 'inline-flex',
              padding: '1.2rem 3rem',
              background: 'var(--text-primary)',
              color: 'var(--bg-primary)',
              borderRadius: '40px',
              textDecoration: 'none',
              fontSize: '0.95rem',
              fontWeight: 500,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
              boxShadow: '0 8px 25px rgba(44, 30, 22, 0.3)'
            }}
            onMouseOver={e => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 15px 35px rgba(44, 30, 22, 0.4)';
              e.currentTarget.style.background = 'var(--accent-brown)';
            }}
            onMouseOut={e => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 8px 25px rgba(44, 30, 22, 0.3)';
              e.currentTarget.style.background = 'var(--text-primary)';
            }}>
              View Menu
            </a>
            
            <a href="#visit" className="interactive" style={{
              display: 'inline-flex',
              padding: '1.2rem 3rem',
              background: 'transparent',
              color: 'var(--text-primary)',
              border: '1px solid rgba(44, 30, 22, 0.2)',
              borderRadius: '40px',
              textDecoration: 'none',
              fontSize: '0.95rem',
              fontWeight: 500,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
            onMouseOver={e => {
              e.currentTarget.style.background = 'rgba(44, 30, 22, 0.05)';
            }}
            onMouseOut={e => {
              e.currentTarget.style.background = 'transparent';
            }}>
              Visit Us
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
