'use client';

import Navbar from '../components/Navbar';

export default function ReviewPage() {
  const reviews = [
    { name: 'Nara', text: 'Bunganya cantik banget, pas banget buat wisuda! Suka banget sama pitanya 🎀', rating: '⭐⭐⭐⭐⭐' },
    { name: 'Salsa', text: 'Admin ramah, pengiriman cepat, dan hasilnya jauh lebih bagus dari foto!', rating: '⭐⭐⭐⭐⭐' },
    { name: 'Putri', text: 'Custom bouquet-nya sesuai request, harganya juga sangat terjangkau.', rating: '⭐⭐⭐⭐⭐' },
  ];

  return (
    <main style={{ 
      backgroundColor: '#fff5f7', 
      minHeight: '100vh', 
      paddingBottom: '50px',
      fontFamily: "Arial, sans-serif"
    }}>
      <Navbar />
      
      <h1 style={{ textAlign: 'center', color: '#d81b60', margin: '40px 0' }}>Customer Reviews 🎀</h1>
      
      <div style={{ 
        maxWidth: '800px', 
        margin: '0 auto', 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '20px',
        padding: '0 20px'
      }}>
        {reviews.map((rev, index) => (
          <div key={index} style={{ 
            background: 'white', 
            padding: '25px', 
            borderRadius: '25px',
            borderLeft: '10px solid #f48fb1',
            boxShadow: '0 5px 15px rgba(216, 27, 96, 0.1)'
          }}>
            <p style={{ fontSize: '18px', color: '#880e4f', marginBottom: '10px' }}>"{rev.text}"</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ color: '#d81b60' }}>- {rev.name}</strong>
              <span>{rev.rating}</span>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}