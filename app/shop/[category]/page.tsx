'use client';

import { useParams } from 'next/navigation';
import Navbar from '../../components/Navbar';

export default function CategoryPage() {
  const params = useParams();
  const category = decodeURIComponent(params.category as string);

  // Contoh data bunga dengan placeholder gambar estetik
  const flowers = [
    { name: 'Pink Rose Bouquet', price: 'Rp 150.000', img: 'https://images.unsplash.com/photo-1597733153607-810696541525?q=80&w=300' },
    { name: 'Soft Tulip Mix', price: 'Rp 200.000', img: 'https://images.unsplash.com/photo-1520763185298-0b4315a41a51?q=80&w=300' },
    { name: 'Elegant Lily White', price: 'Rp 180.000', img: 'https://images.unsplash.com/photo-1565992441121-4367c2967103?q=80&w=300' },
    { name: 'Coquette Ribbon Mix', price: 'Rp 220.000', img: 'https://images.unsplash.com/photo-1582794543137-a8b4816503c5?q=80&w=300' },
  ];

  return (
    <main style={{ backgroundColor: '#fff5f7', minHeight: '100vh', paddingBottom: '50px' }}>
      <Navbar />
      <h1 style={{ textAlign: 'center', color: '#d81b60', margin: '40px 0', fontFamily: 'cursive' }}>{category} 🎀</h1>
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
        gap: '30px', 
        padding: '0 40px' 
      }}>
        {flowers.map((f, index) => (
          <div key={index} style={{ 
            background: 'white', 
            padding: '15px', 
            borderRadius: '30px', 
            boxShadow: '0 10px 20px rgba(216, 27, 96, 0.1)',
            textAlign: 'center',
            transition: 'transform 0.3s ease'
          }}>
            {/* Foto Bunga */}
            <img src={f.img} alt={f.name} style={{ 
              width: '100%', 
              height: '250px', 
              objectFit: 'cover', 
              borderRadius: '20px',
              marginBottom: '15px' 
            }} />
            
            <h3 style={{ color: '#880e4f', margin: '5px 0' }}>{f.name}</h3>
            <p style={{ fontWeight: 'bold', color: '#d81b60' }}>{f.price}</p>
            
            <a href="https://wa.me/6285782916066" style={{ 
              display: 'block', 
              marginTop: '15px', 
              background: '#fce4ec', 
              color: '#880e4f', 
              padding: '12px', 
              borderRadius: '50px', 
              textDecoration: 'none',
              fontWeight: 'bold',
              border: '1px solid #f48fb1'
            }}>
              Order via WA 🎀
            </a>
          </div>
        ))}
      </div>
    </main>
  );
}