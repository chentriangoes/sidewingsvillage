// FREEurMIND.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

import "./FREEurMIND.css";

const FREEurMIND = () => {
  const navItems = [
    { title: 'GOOD ay MITE', link: '/GOODayMITE' },
    { title: 'EYES on LIFE', link: '/EYESonLIFE' },
    { title: 'CODE is LINK', link: '/CODEisLINK' },
    { title: 'HEAR me TALK', link: '/HEARmeTALK' },
    { title: 'KEEP tw RICH', link: '/KEEPtwRICH' },
    { title: 'OPEN to WORK', link: '/OPENtoWORK' },
    { title: 'MORE Dr CHEN', link: '/MOREDrCHEN' },
    { title: 'FREE ur MIND', link: '/FREEurMIND' },
  ];

    const [isMenuOpen, setIsMenuOpen] = useState(false);
  
    // Toggle menu visibility on click
    const handleMenuToggle = () => {
      setIsMenuOpen((prev) => !prev);
    };

  return (
    <div className="page-container">
      <header className="header">
        <div className="heading-container">
        <div className="bars-menu left" onClick={handleMenuToggle}>
          <div className="bar"></div>
          <div className="bar"></div>
          <div className="bar"></div>
        </div>
        <h1 className="heading">FREE ur MIND</h1>
        <div className="bars-menu right" onClick={handleMenuToggle}>
          <div className="bar"></div>
          <div className="bar"></div>
          <div className="bar"></div>
        </div>
        </div>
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

      <main className="video-container">
        <iframe
          className="video"
          src="https://www.youtube.com/embed/dQw4w9WgXcQ"
          title="YouTube video"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </main>
      <footer className="acknowledgement">
        <p>Thank you for visiting my page!</p>
        <p>Copyright &copy; 2025. All Rights Reserved</p>
      </footer>
    </div>
  );
};

export default FREEurMIND;
