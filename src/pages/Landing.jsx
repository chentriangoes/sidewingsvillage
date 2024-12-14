import React, { useState } from 'react';
import { Link } from 'react-router-dom';

import logo from '/Users/yitsun/Downloads/yitsun_chen/src/images/TAIWAN01.png';

// Navigation items
const navItems = [
  { title: 'GOOD ay MITE', link: '/GOODayMITE' },
  { title: 'EYES on LIFE', link: '/EYESonLIFE' },
  { title: 'CODE is LINK', link: '/CODEisLINK' },
  { title: 'HEAR me TALK', link: '/HEARmeTALK' },
  { title: 'KEEP tw RICH', link: '/KEEPtwRICH' },
  { title: 'OPEN to WORK', link: '/OPENtoWORK' },
  { title: 'MORE Dr CHEN', link: '/MOREDrCHEN' },
  { title: 'BLOW ur MIND', link: '/BLOWurMIND' },
];

// Array of video sources (src URLs)

export default function LIVEnoFEAR() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Toggle menu visibility on click
  const handleMenuToggle = () => {
    setIsMenuOpen((prev) => !prev);
  };

  return (
    <div className="page-container">

      <header className="header">
        <h1 className="heading">CARE of ROOT</h1>
      </header>
      
      <div>
           {isMenuOpen && (
                <div className="X-Scroll-Bar">
                   {navItems.map((item, index) => (
                                <Link
                                  key={index}
                                  to={item.link}
                                  className="X-Scroll-Bar-Item"
                                  onClick={() => setIsMenuOpen(false)} // Close menu on link click
                                >
                                  {item.title}
                                </Link>
                              ))} 
                </div>
                                      )}
      </div>                          

      <main className="contents-container">

             <img src={logo} className="TAIWAN-logo" onClick={handleMenuToggle} alt="TAIWAN Logo" />

      </main>
      <footer className="acknowledgement">
        <p>Thank you for visiting my page!</p>
        <p>Copyright &copy; 2025. All Rights Reserved</p>
      </footer>
    </div>
  );
}
