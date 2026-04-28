import Link from 'next/link';

export default function NotFound() {
  return (
    <div style={{
      height: '100vh',
      width: '100vw',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      background: 'var(--bg-primary, #f8f5f0)',
      color: 'var(--text-primary, #2c1e16)',
      fontFamily: "'Outfit', sans-serif",
      textAlign: 'center',
      padding: '2rem'
    }}>
      <h1 style={{
        fontSize: 'clamp(4rem, 10vw, 8rem)',
        fontFamily: "'Playfair Display', serif",
        marginBottom: '1rem',
        color: 'var(--accent-gold, #c49a6c)'
      }}>
        404
      </h1>
      <h2 style={{
        fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
        marginBottom: '2rem',
        fontWeight: 400
      }}>
        Page Not Found
      </h2>
      <p style={{
        color: 'var(--text-secondary, #5c4b41)',
        marginBottom: '3rem',
        maxWidth: '500px',
        lineHeight: 1.6
      }}>
        The page you are looking for doesn't exist or has been moved. 
        If you typed the URL manually, please double-check your spelling.
      </p>
      <Link href="/" className="interactive" style={{
        padding: '1rem 2.5rem',
        background: 'var(--text-primary, #2c1e16)',
        color: 'var(--bg-primary, #f8f5f0)',
        textDecoration: 'none',
        borderRadius: '30px',
        fontWeight: 500,
        letterSpacing: '0.05em',
        textTransform: 'uppercase',
        transition: 'all 0.3s ease'
      }}>
        Return Home
      </Link>
    </div>
  );
}
