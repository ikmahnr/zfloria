'use client'; // Wajib ada karena ini Client Component

import Link from 'next/link';

export default function Navbar() {
  // Style agar tulisan terlihat cantik dan rapi
  const linkStyle = { 
    margin: '0 20px', 
    textDecoration: 'none', 
    color: '#880e4f', 
    fontWeight: '600',
    fontSize: '18px',
    transition: 'color 0.3s'
  };
  
  return (
    <nav style={{ 
      padding: '25px', 
      display: 'flex', 
      justifyContent: 'center', 
      background: 'rgba(255, 255, 255, 0.5)', // Efek transparan/glass
      backdropFilter: 'blur(5px)',
      borderBottom: '1px solid #f8bbd0',
      position: 'sticky', // Biar nempel di atas pas discroll
      top: 0,
      zIndex: 1000
    }}>
      <Link href="/" style={linkStyle}>Home</Link>
      <Link href="/shop" style={linkStyle}>Shop</Link>
      <Link href="/review" style={linkStyle}>Review</Link>
      <Link href="/about" style={linkStyle}>About</Link>
    </nav>
  );
}