'use client';
import { motion } from 'framer-motion';

const menuItems = [
  {
    category: "Signatures",
    items: [
      { name: "Vanilla Bean Latte", price: "$6.50", desc: "House-made madagascar vanilla syrup, espresso, microfoam.", img: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=300&q=80" },
      { name: "Smoked Butterscotch", price: "$7.00", desc: "Smoked sea salt, rich butterscotch, double espresso.", img: "https://images.unsplash.com/photo-1553909489-cd47ce2bf280?auto=format&fit=crop&w=300&q=80" },
      { name: "Matcha Rose", price: "$6.50", desc: "Ceremonial matcha, oat milk, subtle rose water finish.", img: "https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?auto=format&fit=crop&w=300&q=80" }
    ]
  },
  {
    category: "Pastries",
    items: [
      { name: "Almond Croissant", price: "$5.50", desc: "Twice-baked, frangipane filling, powdered sugar.", img: "https://images.unsplash.com/photo-1530610476181-d83430b64dcb?auto=format&fit=crop&w=300&q=80" },
      { name: "Cardamom Bun", price: "$4.50", desc: "Swedish style sweet bun with freshly ground cardamom.", img: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=300&q=80" },
      { name: "Lemon Olive Oil Cake", price: "$6.00", desc: "Moist, citrusy, topped with candied lemon peel.", img: "https://images.unsplash.com/photo-1571115177098-24de43152bf7?auto=format&fit=crop&w=300&q=80" }
    ]
  }
];

export default function MenuSection() {
  return (
    <section id="menu" style={{ padding: '8rem 0', position: 'relative' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <motion.p 
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            style={{ color: 'var(--accent-gold)', letterSpacing: '0.2em', textTransform: 'uppercase', fontSize: '0.85rem', marginBottom: '1rem' }}
          >
            Taste the Craft
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)', color: 'var(--text-primary)' }}
          >
            Our <span style={{ fontStyle: 'italic', color: 'var(--accent-brown)' }}>Offerings</span>
          </motion.h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem', maxWidth: '1000px', margin: '0 auto' }}>
          {menuItems.map((section, sectionIdx) => (
            <div key={section.category}>
              <h3 style={{ 
                fontSize: '1.8rem', 
                color: 'var(--text-primary)', 
                borderBottom: '1px solid rgba(196, 154, 108, 0.3)',
                paddingBottom: '1rem',
                marginBottom: '2rem',
                fontFamily: "'Playfair Display', serif"
              }}>
                {section.category}
              </h3>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                {section.items.map((item, idx) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: idx * 0.1 }}
                    className="glass-panel interactive"
                    style={{
                      padding: '1.5rem',
                      display: 'flex',
                      gap: '1rem',
                      alignItems: 'center',
                      background: 'rgba(255, 255, 255, 0.4)',
                      transition: 'all 0.3s ease',
                      cursor: 'none'
                    }}
                    whileHover={{
                      y: -5,
                      boxShadow: '0 15px 30px rgba(196, 154, 108, 0.2)',
                      background: 'rgba(255, 255, 255, 0.8)'
                    }}
                  >
                    <div style={{ width: '80px', height: '80px', borderRadius: '50%', overflow: 'hidden', flexShrink: 0 }}>
                      <img src={item.img} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                        <h4 style={{ fontSize: '1.1rem', color: 'var(--text-primary)', fontFamily: "'Playfair Display', serif", fontWeight: 600 }}>{item.name}</h4>
                        <span style={{ color: 'var(--accent-brown)', fontWeight: 500, fontSize: '1rem' }}>{item.price}</span>
                      </div>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.5 }}>
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
