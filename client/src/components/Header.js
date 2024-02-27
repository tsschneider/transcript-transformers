import React from 'react';
import logo from '../pbs-wisc-logo-white.png'; 

const Header = () => {
    const headerStyle = {
      backgroundColor: '#2638c4', // PBS Wisconsin Blue
      width: '100%',
      padding: '10px 0px 5px 20px',
      boxSizing: 'border-box',
      position: 'fixed',
      top: 0,
      left: 0,
      zIndex: 1000
    };
  
    return (
      <header style={headerStyle}>
        <img src={logo} alt="PBS Wisconsin Logo" style={{ height: '50px' }} />
      </header>
    );
  };
  
  export default Header;