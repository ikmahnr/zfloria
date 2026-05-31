import './globals.css'; // Wajib ada untuk mengaktifkan CSS global termasuk kursor pita

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {/* YouTube Music Player - Pink Border Edition */}
        <div style={{ 
          position: 'fixed', 
          bottom: '20px', 
          right: '20px', 
          zIndex: 9999,
          padding: '5px', 
          background: '#f8bbd0', 
          borderRadius: '20px',
          boxShadow: '0 8px 20px rgba(216, 27, 96, 0.3)',
          overflow: 'hidden'
        }}>
          <iframe 
            width="280" 
            height="150" 
            src="https://www.youtube.com/embed/u9raS7-NisU?autoplay=1&loop=1&playlist=u9raS7-NisU" 
            title="Zfloria Music"
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen
            style={{ borderRadius: '15px' }}
          ></iframe>
        </div>
        
        {children}
      </body>
    </html>
  );
}