import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const navItems = [
  { title: 'GOOD ay MITE', link: '/GOODayMITE' },
  { title: 'EYES on LIFE', link: '/EYESonLIFE' },
  { title: 'CODE is LINK', link: '/CODEisLINK' },
  { title: 'HEAR me TALK', link: '/HEARmeTALK' },
  { title: 'KEEP tw RICH', link: '/KEEPtwRICH' },
  { title: 'OPEN to WORK', link: '/OPENtoWORK' },
  { title: 'MORE Dr CHEN', link: '/MOREDrCHEN' },
];

export default function Landing() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMouseEnter = () => {
    setIsMenuOpen(true);
  };

  const handleMouseLeave = () => {
    setIsMenuOpen(false);
  };

  return (
    <div>
      {/* Hamburger Menu Icon */}
      <div 
        className="hamburger-menu"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </div>

      {/* Dropdown Menu */}
      {isMenuOpen && (
        <div 
          className="dropdown-menu"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {navItems.map((item, index) => (
            <Link
              key={index}
              to={item.link}
              className="dropdown-item"
              onClick={() => setIsMenuOpen(false)} /* Close menu on click */
            >
              {item.title}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
