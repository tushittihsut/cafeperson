'use client';
import { motion } from 'framer-motion';

export default function AboutSection() {
  return (
    <section id="about" style={{ padding: '8rem 0', position: 'relative' }}>
      <div className="container">
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: 'clamp(3rem, 8vw, 6rem)',
          alignItems: 'center'
        }}>
          
          {/* Text Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <p style={{ color: 'var(--accent-gold)', letterSpacing: '0.2em', textTransform: 'uppercase', fontSize: '0.85rem', marginBottom: '1rem' }}>
              Our Story
            </p>
            <h2 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', color: 'var(--text-primary)', marginBottom: '1.5rem', lineHeight: 1.15 }}>
              A sanctuary for the <br />
              <span style={{ fontStyle: 'italic', color: 'var(--accent-brown)' }}>senses.</span>
            </h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.7 }}>
              <p>
                Founded on the belief that coffee is an art form, Lumina Café is designed to be a retreat from the rush of the city. Every corner of our space is curated to foster connection and creativity.
              </p>
              <p>
                We partner with independent farmers across the globe to bring you ethically sourced, premium beans. Our master roasters coax out the delicate flavor profiles, ensuring that every sip is an experience in itself.
              </p>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              style={{ marginTop: '2.5rem' }}
            >
              <img src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=300&q=80" alt="Coffee pouring" style={{ width: '150px', height: '150px', objectFit: 'cover', borderRadius: '50%', border: '4px solid var(--bg-primary)', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} />
            </motion.div>
          </motion.div>

          {/* Image Column */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{ position: 'relative', width: '100%', maxWidth: '500px', margin: '0 auto' }}
            className="interactive"
            whileHover={{ scale: 1.02 }}
          >
            <div style={{
              position: 'absolute',
              top: '30px', right: '-30px',
              width: '100%', height: '100%',
              background: 'var(--accent-gold)',
              borderRadius: '20px',
              opacity: 0.3,
              zIndex: 0,
              transition: 'transform 0.5s ease'
            }} className="shadow-layer" />
            
            <div style={{
              position: 'relative',
              zIndex: 1,
              width: '100%',
              aspectRatio: '4/5',
              borderRadius: '20px',
              overflow: 'hidden',
              boxShadow: '0 20px 40px rgba(44, 30, 22, 0.15)'
            }}>
              <img 
                src="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=800&q=80" 
                alt="Cafe Interior" 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          </motion.div>

        </div>
      </div>
      
      <style>{`
        .interactive:hover .shadow-layer {
          transform: translate(-10px, 10px);
        }
      `}</style>
    </section>
  );
}
