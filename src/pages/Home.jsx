import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// Navigation items
const navItems = [
  { title: 'More', link: '/CV' },
  { title: 'Health in Partnership', link: '/work' },
  { title: 'Coding Project(s)', link: '/coding' },
  { title: 'Contact Dr Chen', link: '/contact' },
];

// Array of video sources (src URLs)
const videoUrls = [
  "https://www.youtube.com/embed/Geuzrl5h1tY?si=T6lBbLeZFW2LwRfs",
  "https://www.youtube.com/embed/N7RnlUO2DOU?si=8KOT8YUD2jt1dWwp",
  "https://www.youtube.com/embed/Hb1HVBLnU64?si=CrzMLBjy101CVc3D",
];

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Toggle menu visibility
  const handleMouseEnter = () => setIsMenuOpen(true);
  const handleMouseLeave = () => setIsMenuOpen(false);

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
                onClick={() => setIsMenuOpen(false)} // Close menu on click
              >
                {item.title}
              </Link>
            ))}
          </div>
        )}
      </div>

      <div className="contents-container">
        {/* Map through the videoUrls array to render each video */}
        {videoUrls.map((url, index) => (
          <div className="video-container" key={index}>
            <iframe
              width="560"
              height="315"
              src={url}
              title={`YouTube video player ${index + 1}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          </div>
        ))}
      </div>      
      </div>
  );
}
