import React from 'react';

function App() {
  const handleClick = () => {
    alert('Button clicked!');
  };

  const buttonStyle = {
    backgroundColor: 'red',
    color: 'white',
    padding: '15px 30px',
    fontSize: '1.2em',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
    transition: 'background-color 0.3s ease, transform 0.1s ease',
  };

  const appContainerStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#282c34', // A dark background for better button visibility
    fontFamily: 'Arial, sans-serif',
  };

  // Note: For advanced hover/active states with inline styles,
  // you would typically manage state or use external CSS.
  // This provides basic static styling.

  return (
    <div style={appContainerStyle}>
      <button style={buttonStyle} onClick={handleClick}>
        Click Me
      </button>
    </div>
  );
}

export default App;