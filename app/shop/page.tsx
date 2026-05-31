'use client';
import Link from 'next/link';
import Navbar from '../components/Navbar';

export default function Shop() {
  const categories = ['Bouquet Graduation', 'Bouquet Fresh Flower', 'Bouquet Birthday', 'Gift', 'Custom Bouquet'];
  
  return (
    <main style={{ backgroundColor: '#fff5f7', minHeight: '100vh' }}>
      <Navbar />
      <h1 style={{ textAlign: 'center', color: '#d81b60', padding: '40px' }}>Pilih Kategori Bunga 🎀</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', padding: '20px' }}>
        {categories.map((cat) => (
          <Link href={`/shop/${cat}`} key={cat} style={{ 
            textDecoration: 'none',
            padding: '40px', 
            background: 'white', 
            borderRadius: '20px', 
            textAlign: 'center', 
            border: '2px solid #ffcdd2',
            color: '#880e4f',
            fontWeight: 'bold'
          }}>
            {cat}
          </Link>
        ))}
      </div>
    </main>
  );
}