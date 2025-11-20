import React from 'react';

function Home() {
  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      height: '100%',
      width: '100%',
      flexDirection: 'column',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      textAlign: 'center',
      margin: 0,
      padding: '20px',
      boxSizing: 'border-box'
    }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Algorithm Visualizer</h1>
      <p style={{ fontSize: '1.2rem', maxWidth: '600px' }}>
        Welcome to Algorithm Visualizer! Use the sidebar to navigate to different visualization tools.
      </p>
    </div>
  );
}

export default Home;