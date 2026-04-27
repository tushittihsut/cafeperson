'use client';
import { motion } from 'framer-motion';
import { MapPin, Clock } from 'lucide-react';

export default function CTASection() {
  return (
    <section id="visit" style={{ padding: '8rem 0', position: 'relative' }}>
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          style={{ 
            background: 'var(--text-primary)',
            borderRadius: '30px',
            padding: 'clamp(3rem, 8vw, 6rem) clamp(1rem, 5vw, 3rem)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            color: 'var(--bg-primary)',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Subtle background glow */}
          <div style={{
            position: 'absolute',
            top: '-50%', left: '50%',
            transform: 'translateX(-50%)',
            width: '600px', height: '600px',
            background: 'radial-gradient(circle, rgba(196, 154, 108, 0.15) 0%, transparent 70%)',
            zIndex: 0
          }} />

          <div style={{ position: 'relative', zIndex: 10 }}>
            <h2 style={{ 
              fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', 
              fontFamily: "'Playfair Display', serif",
              lineHeight: 1.1,
              marginBottom: '1.5rem'
            }}>
              Experience the <br />
              <span style={{ fontStyle: 'italic', color: 'var(--accent-gold)' }}>Perfect Cup.</span>
            </h2>
            <p style={{
              fontSize: 'clamp(1rem, 2vw, 1.1rem)',
              color: 'rgba(248, 245, 240, 0.7)',
              maxWidth: '500px',
              margin: '0 auto 3rem auto',
              lineHeight: 1.6
            }}>
              Join us for your morning ritual or an afternoon escape. We can't wait to welcome you.
            </p>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', color: 'var(--bg-primary)' }}>
                <MapPin size={20} color="var(--accent-gold)" />
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Location</div>
                  <div style={{ color: 'rgba(248, 245, 240, 0.7)', fontSize: '0.85rem' }}>123 Artisan Way, Coffee District</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', color: 'var(--bg-primary)' }}>
                <Clock size={20} color="var(--accent-gold)" />
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Hours</div>
                  <div style={{ color: 'rgba(248, 245, 240, 0.7)', fontSize: '0.85rem' }}>Mon-Sun: 7am - 6pm</div>
                </div>
              </div>
            </div>
            
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href="#menu" className="interactive" style={{
                display: 'inline-block',
                padding: '1rem 2.5rem',
                background: 'var(--accent-gold)',
                color: 'var(--text-primary)',
                borderRadius: '40px',
                textDecoration: 'none',
                fontSize: '0.9rem',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                transition: 'all 0.3s ease',
              }}
              onMouseOver={e => e.currentTarget.style.background = '#dcb68c'}
              onMouseOut={e => e.currentTarget.style.background = 'var(--accent-gold)'}>
                View Menu
              </a>
              <a href="#" className="interactive" style={{
                display: 'inline-block',
                padding: '1rem 2.5rem',
                background: 'transparent',
                color: 'var(--bg-primary)',
                border: '1px solid rgba(248, 245, 240, 0.3)',
                borderRadius: '40px',
                textDecoration: 'none',
                fontSize: '0.9rem',
                fontWeight: 500,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                transition: 'all 0.3s ease',
              }}
              onMouseOver={e => e.currentTarget.style.background = 'rgba(248, 245, 240, 0.1)'}
              onMouseOut={e => e.currentTarget.style.background = 'transparent'}>
                Get Directions
              </a>
            </div>
          </div>
        </motion.div>
      </div>
      
      <div style={{ textAlign: 'center', marginTop: '4rem', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
        © {new Date().getFullYear()} Lumina Café. All rights reserved.
      </div>
    </section>
  );
}
