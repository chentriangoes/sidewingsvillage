import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// Navigation items
const navItems = [
  { title: 'GOOD ay MITE', link: '/GOODayMITE' },
  { title: 'EYES on LIFE', link: '/EYESonLIFE' },
  { title: 'CODE is LINK', link: '/CODEisLINK' },
  { title: 'HEAR me TALK', link: '/HEARmeTALK' },
  { title: 'KEEP tw RICH', link: '/KEEPtwRICH' },
  { title: 'OPEN to WORK', link: '/OPENtoWORK' },
  { title: 'MORE Dr CHEN', link: '/MOREDrCHEN' },
];

// Array of video sources (src URLs)
const videoUrls = [
  "https://www.youtube.com/embed/Geuzrl5h1tY?si=T6lBbLeZFW2LwRfs", // By only clicking it, the video will appear in another page as full screnn
  "https://www.youtube.com/embed/N7RnlUO2DOU?si=8KOT8YUD2jt1dWwp",
  "https://www.youtube.com/embed/Hb1HVBLnU64?si=CrzMLBjy101CVc3D",
];

export default function LIVEnoFEAR() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Toggle menu visibility
  const handleMouseEnter = () => setIsMenuOpen(true);
  const handleMouseLeave = () => setIsMenuOpen(false);

  const today = new Date();
  const videoIndex = today.getDate() % videoUrls.length; // Cycles through videos based on the date

  return (
    <div>
      <h1 className="header-style">LIVE no FEAR</h1>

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
<div className='contents-container'>
      <div className="image-container">
          <iframe
            width="560"
            height="315"
            src={videoUrls[videoIndex]}
            title="YouTube video player of the day"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          ></iframe>
        </div>   
        </div>
      </div>
  );
}
