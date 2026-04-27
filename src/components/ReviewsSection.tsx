'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { ArrowLeft, ArrowRight, Star } from 'lucide-react';

const reviews = [
  {
    text: "The most serene café experience in the city. The Single Origin pour-over changed how I view coffee.",
    author: "Elena R.",
    role: "Local Artist"
  },
  {
    text: "Immaculate vibes and incredible pastries. The Cardamom Bun paired with a vanilla latte is heaven.",
    author: "James T.",
    role: "Regular"
  },
  {
    text: "A true sanctuary. I come here every weekend to read and unwind. The attention to detail is unmatched.",
    author: "Sophia L.",
    role: "Food Critic"
  }
];

export default function ReviewsSection() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % reviews.length);
  const prev = () => setCurrent((c) => (c - 1 + reviews.length) % reviews.length);

  return (
    <section id="reviews" style={{ padding: '8rem 0', position: 'relative', background: 'var(--bg-secondary)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <p style={{ color: 'var(--accent-gold)', letterSpacing: '0.2em', textTransform: 'uppercase', fontSize: '0.85rem', marginBottom: '1rem' }}>
            Testimonials
          </p>
          <h2 style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)', color: 'var(--text-primary)' }}>
            Word of <span style={{ fontStyle: 'italic', color: 'var(--accent-brown)' }}>Mouth</span>
          </h2>
        </div>

        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center', position: 'relative' }}>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
            {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={20} fill="var(--accent-gold)" color="var(--accent-gold)" />)}
          </div>

          <div style={{ height: '220px', position: 'relative' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                style={{ position: 'absolute', width: '100%' }}
              >
                <h3 style={{ 
                  fontSize: 'clamp(1.4rem, 4vw, 2rem)', 
                  color: 'var(--text-primary)', 
                  fontFamily: "'Playfair Display', serif",
                  lineHeight: 1.5,
                  marginBottom: '2rem',
                  fontWeight: 400,
                  fontStyle: 'italic'
                }}>
                  "{reviews[current].text}"
                </h3>
                <div style={{ color: 'var(--text-primary)', fontWeight: 600, fontSize: '1.1rem', marginBottom: '0.2rem' }}>
                  {reviews[current].author}
                </div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  {reviews[current].role}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '2rem' }}>
            <button 
              onClick={prev}
              className="interactive"
              style={{ 
                width: '45px', height: '45px', borderRadius: '50%', 
                border: '1px solid var(--accent-brown)', background: 'transparent',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--text-primary)', transition: 'all 0.3s ease'
              }}
              onMouseOver={e => {
                e.currentTarget.style.background = 'var(--accent-brown)';
                e.currentTarget.style.color = '#fff';
              }}
              onMouseOut={e => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = 'var(--text-primary)';
              }}
            >
              <ArrowLeft size={20} />
            </button>
            <button 
              onClick={next}
              className="interactive"
              style={{ 
                width: '45px', height: '45px', borderRadius: '50%', 
                border: '1px solid var(--accent-brown)', background: 'transparent',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--text-primary)', transition: 'all 0.3s ease'
              }}
              onMouseOver={e => {
                e.currentTarget.style.background = 'var(--accent-brown)';
                e.currentTarget.style.color = '#fff';
              }}
              onMouseOut={e => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = 'var(--text-primary)';
              }}
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
