'use client';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 100,
        padding: '1.2rem clamp(1.5rem, 5vw, 4rem)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: scrolled ? 'rgba(248, 245, 240, 0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(196, 154, 108, 0.15)' : '1px solid transparent',
        transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)'
      }}
    >
      <Link href="/" className="interactive" style={{ 
        fontSize: 'clamp(1.3rem, 3vw, 1.8rem)', 
        fontFamily: "'Playfair Display', serif",
        fontWeight: 600,
        color: 'var(--text-primary)',
        textDecoration: 'none',
        letterSpacing: '0.02em'
      }}>
        Lumina <span style={{ fontStyle: 'italic', fontWeight: 400, color: 'var(--accent-gold)' }}>Café</span>
      </Link>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: 'clamp(1.5rem, 3vw, 3rem)' }}>
        <div style={{ 
          display: 'flex', 
          gap: 'clamp(1.5rem, 3vw, 3rem)', 
          fontSize: '0.85rem', 
          fontWeight: 500, 
          letterSpacing: '0.08em',
          textTransform: 'uppercase'
        }} className="nav-links">
          {['About', 'Menu', 'Gallery'].map(link => (
            <a key={link} href={`#${link.toLowerCase()}`} className="interactive" style={{ 
              color: 'var(--text-secondary)', 
              textDecoration: 'none', 
              transition: 'color 0.3s',
            }}
            onMouseOver={e => e.currentTarget.style.color = 'var(--accent-gold)'}
            onMouseOut={e => e.currentTarget.style.color = 'var(--text-secondary)'}>
              {link}
            </a>
          ))}
        </div>
        
        <a href="#visit" className="interactive" style={{
          padding: '0.7rem 1.8rem',
          background: 'var(--text-primary)',
          color: 'var(--bg-primary)',
          borderRadius: '30px',
          textDecoration: 'none',
          fontSize: '0.85rem',
          fontWeight: 500,
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        onMouseOver={e => {
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = '0 8px 20px rgba(44, 30, 22, 0.2)';
          e.currentTarget.style.background = 'var(--accent-brown)';
        }}
        onMouseOut={e => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = 'none';
          e.currentTarget.style.background = 'var(--text-primary)';
        }}>
          Visit Us
        </a>
      </div>
      
      <style>{`
        @media (max-width: 768px) {
          .nav-links { display: none !important; }
        }
      `}</style>
    </motion.nav>
  );
}
