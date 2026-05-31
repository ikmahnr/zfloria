'use client';

import Navbar from '../components/Navbar';

export default function About() {
  return (
    <main style={{ 
      backgroundColor: '#fff5f7', 
      minHeight: '100vh', 
      paddingBottom: '50px',
      fontFamily: "'Segoe UI', sans-serif"
    }}>
      <Navbar />
      
      {/* Container Utama */}
      <div style={{ 
        maxWidth: '700px', 
        margin: '50px auto', 
        padding: '40px', 
        background: 'white', 
        borderRadius: '40px',
        boxShadow: '0 10px 30px rgba(216, 27, 96, 0.1)',
        textAlign: 'center'
      }}>
        <div style={{ fontSize: '60px', marginBottom: '20px' }}>🎀</div>
        <h1 style={{ color: '#880e4f', marginBottom: '20px' }}>About Zfloria_</h1>
        
        <p style={{ color: '#555', lineHeight: '1.8', fontSize: '18px', marginBottom: '30px' }}>
          Selamat datang di Zfloria_! Kami percaya bahwa setiap bunga memiliki cerita. 
          Zfloria_ lahir dari kecintaan kami terhadap keindahan detail, 
          mulai dari rangkaian bunga segar hingga sentuhan seni <i>crochet</i> 
          yang dibuat dengan penuh ketelitian.
        </p>

        <div style={{ 
          background: '#fff5f7', 
          padding: '20px', 
          borderRadius: '20px', 
          border: '1px dashed #f48fb1',
          marginBottom: '30px'
        }}>
          <h3 style={{ color: '#d81b60', margin: '0 0 10px 0' }}>Why Choose Us?</h3>
          <p style={{ color: '#880e4f', margin: 0 }}>
            Setiap produk kami dipersiapkan dengan hati. Kami tidak hanya menjual bunga, 
            tapi memberikan kebahagiaan yang bisa kamu genggam dalam setiap rangkaian.
          </p>
        </div>

        <a href="https://wa.me/6285782916066" style={{ 
          display: 'inline-block',
          padding: '15px 30px',
          background: '#d81b60',
          color: 'white',
          borderRadius: '50px',
          textDecoration: 'none',
          fontWeight: 'bold'
        }}>
          Chat dengan Admin 🌸
        </a>
      </div>

      {/* Bagian bawah yang tadi tidak muncul */}
      <div style={{ 
          maxWidth: '700px', // Ditambahkan supaya lebarnya sama dengan kotak di atas
          margin: '0 auto', 
          padding: '40px', 
          background: 'white', 
          borderRadius: '30px',
          textAlign: 'center',
          boxShadow: '0 5px 15px rgba(0,0,0,0.05)'
        }}>
          <h2 style={{ color: '#880e4f', fontFamily: 'cursive' }}>Made with Love 🎀</h2>
          <p style={{ color: '#555', maxWidth: '600px', margin: '10px auto' }}>
            Setiap tangkai bunga yang kami rangkai membawa pesan kebahagiaan untuk orang tersayang. 
        
          </p>
          <div style={{ marginTop: '20px', fontSize: '24px' }}>
            🌸 ✨ 🎀 ✨ 🌸
          </div>
        </div>

    </main>
  );
}