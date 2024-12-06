import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const navItems = [
  { title: 'More', link: '/CV' },
  { title: 'Health in Partnership', link: '/work' },
  { title: 'Coding Project(s)', link: '/coding' },
  { title: 'Contact Dr Chen', link: '/contact' },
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
