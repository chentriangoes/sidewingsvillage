//type rfc to automatically import
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
//import ShadeButton from '/Users/yitsun/Downloads/yitsun_chen/src/components/button/ShadeButton.jsx';

const navItems = [
  { title: 'Curriculum Vitae', link: '/CV' },
  { title: 'Work(s)', link: '/work' },
  { title: 'Coding Project(s)', link: '/coding' },
  { title: 'Contact Dr Chen', link: '/contact' },
];


export default function Home() {

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMouseEnter = () => {
    setIsMenuOpen(true);
  };

  const handleMouseLeave = () => {
    setIsMenuOpen(false);
  };

  return (
    <div>
          <h1 className="header-style">TAIWAN</h1>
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
          <div className="contents-container">
            <div className="subheading-style">
                  <div>TBA Maybe a video or gif about Taiwan with subtitle and music</div>
                  <div>TBA Maybe a video or gif about Taiwan with subtitle and music</div>
                  <div>TBA Maybe a video or gif about Taiwan with subtitle and music</div>
                  <div>TBA Maybe a video or gif about Taiwan with subtitle and music</div>
                  <div>TBA Maybe a video or gif about Taiwan with subtitle and music</div>
                  <div>TBA Maybe a video or gif about Taiwan with subtitle and music</div>
                  <div>TBA Maybe a video or gif about Taiwan with subtitle and music</div>
            </div>
            </div>
                      {/* Navigation */}
         
  </div>
  );
}