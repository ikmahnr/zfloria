'use client';
import { useRouter } from 'next/navigation';
import Navbar from './components/Navbar';
import confetti from 'canvas-confetti';

export default function Home() {
  const router = useRouter();

  const handleExplore = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#f8bbd0', '#d81b60', '#ffffff']
    });
    
    setTimeout(() => {
      router.push('/shop');
    }, 1000);
  };

  return (
    <main style={{
      minHeight: '100vh',
      backgroundColor: '#fff5f7',
      backgroundImage: 'radial-gradient(#ffcdd2 1px, transparent 1px)',
      backgroundSize: '40px 40px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      paddingBottom: '100px',
      position: 'relative'
    }}>
      <Navbar />

      {/* Floating Flowers */}
      <div style={{ position: 'absolute', top: '15%', left: '10%', fontSize: '30px' }} className="floating-flower">🌸</div>
      <div style={{ position: 'absolute', top: '25%', right: '15%', fontSize: '30px' }} className="floating-flower">🌺</div>
      <div style={{ position: 'absolute', bottom: '20%', left: '20%', fontSize: '30px' }} className="floating-flower">🌸</div>

      {/* Hero Section */}
      <div style={{ 
        marginTop: '80px', 
        textAlign: 'center', 
        padding: '60px',
        background: 'rgba(255, 255, 255, 0.4)',
        backdropFilter: 'blur(10px)',
        borderRadius: '50px',
        border: '1px solid rgba(255, 255, 255, 0.5)',
        boxShadow: '0 8px 32px 0 rgba(216, 27, 96, 0.2)',
        zIndex: 1
      }}>
        <div style={{ fontSize: '70px' }}>🎀 🌸 🎀</div>
        
        <h1 style={{ fontSize: '95px', fontWeight: '900', color: '#d81b60', margin: '10px 0' }}>
          Zfloria_
        </h1>

        <p style={{ fontSize: '22px', color: '#880e4f', fontStyle: 'italic', marginBottom: '30px' }}>
          "Your happiness, our blooming priority."
        </p>
        
        <button 
          onClick={handleExplore}
          style={{
            padding: '15px 40px',
            backgroundColor: '#d81b60',
            color: 'white',
            border: 'none',
            borderRadius: '30px',
            fontSize: '18px',
            cursor: 'pointer',
            boxShadow: '0 4px 15px rgba(216, 27, 96, 0.3)'
          }}
        >
          🎁 Explore Collections
        </button>
      </div>

      <div style={{ marginTop: '50px', display: 'flex', gap: '20px', zIndex: 1 }}>
        <div style={{ padding: '15px', background: 'white', borderRadius: '20px' }}>✨ Fresh Flowers</div>
        <div style={{ padding: '15px', background: 'white', borderRadius: '20px' }}>✨ Custom Gift</div>
        <div style={{ padding: '15px', background: 'white', borderRadius: '20px' }}>✨ Fast Delivery</div>
      </div>
    </main>
  );
}