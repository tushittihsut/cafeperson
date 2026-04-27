'use client';
import { motion } from 'framer-motion';

export default function ReservationSection() {
  return (
    <section id="reservation" style={{ padding: '8rem 0', position: 'relative' }}>
      <div className="container">
        <div style={{ 
          display: 'flex', 
          flexDirection: 'row', 
          flexWrap: 'wrap',
          background: 'var(--bg-secondary)', 
          borderRadius: '24px', 
          overflow: 'hidden',
          boxShadow: '0 20px 40px rgba(44, 30, 22, 0.05)'
        }}>
          
          {/* Image Half */}
          <div style={{ flex: '1 1 400px', minHeight: '400px', position: 'relative' }}>
            <img 
              src="https://images.unsplash.com/photo-1525610553991-2bede1a236e2?auto=format&fit=crop&w=800&q=80" 
              alt="Reserve a table" 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          {/* Form Half */}
          <div style={{ flex: '1 1 400px', padding: 'clamp(2rem, 5vw, 4rem)' }}>
            <p style={{ color: 'var(--accent-gold)', letterSpacing: '0.2em', textTransform: 'uppercase', fontSize: '0.85rem', marginBottom: '1rem' }}>
              Book a Table
            </p>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--text-primary)', marginBottom: '2rem', fontFamily: "'Playfair Display', serif" }}>
              Reserve Your Spot
            </h2>

            <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                <input type="text" placeholder="Name" style={{ flex: 1, padding: '1rem', borderRadius: '8px', border: '1px solid rgba(196, 154, 108, 0.3)', background: 'transparent', color: 'var(--text-primary)', outline: 'none', minWidth: '150px' }} />
                <input type="email" placeholder="Email" style={{ flex: 1, padding: '1rem', borderRadius: '8px', border: '1px solid rgba(196, 154, 108, 0.3)', background: 'transparent', color: 'var(--text-primary)', outline: 'none', minWidth: '150px' }} />
              </div>
              <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                <input type="date" style={{ flex: 1, padding: '1rem', borderRadius: '8px', border: '1px solid rgba(196, 154, 108, 0.3)', background: 'transparent', color: 'var(--text-primary)', outline: 'none', minWidth: '150px' }} />
                <input type="time" style={{ flex: 1, padding: '1rem', borderRadius: '8px', border: '1px solid rgba(196, 154, 108, 0.3)', background: 'transparent', color: 'var(--text-primary)', outline: 'none', minWidth: '150px' }} />
                <select style={{ flex: 1, padding: '1rem', borderRadius: '8px', border: '1px solid rgba(196, 154, 108, 0.3)', background: 'transparent', color: 'var(--text-primary)', outline: 'none', minWidth: '150px' }}>
                  <option>1 Person</option>
                  <option>2 People</option>
                  <option>3 People</option>
                  <option>4+ People</option>
                </select>
              </div>
              <textarea placeholder="Special Requests" rows={3} style={{ padding: '1rem', borderRadius: '8px', border: '1px solid rgba(196, 154, 108, 0.3)', background: 'transparent', color: 'var(--text-primary)', outline: 'none', resize: 'none' }}></textarea>
              
              <button className="interactive" type="button" style={{
                padding: '1.2rem',
                background: 'var(--text-primary)',
                color: 'var(--bg-primary)',
                border: 'none',
                borderRadius: '8px',
                fontSize: '1rem',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                transition: 'all 0.3s ease',
                marginTop: '1rem'
              }}
              onMouseOver={e => e.currentTarget.style.background = 'var(--accent-brown)'}
              onMouseOut={e => e.currentTarget.style.background = 'var(--text-primary)'}>
                Confirm Reservation
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
