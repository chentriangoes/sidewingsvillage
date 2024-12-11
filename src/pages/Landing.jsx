import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import './Landing.css';

import jpgImage from '/Users/yitsun/Downloads/yitsun_chen/src/images/Landing01.jpg';
import gifImage from '/Users/yitsun/Downloads/yitsun_chen/src/images/Landing01.gif';
import gitAudio from '/Users/yitsun/Downloads/yitsun_chen/src/audios/Landing01.mp3';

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
  const [isMenuOpen, setIsMenuOpen] = useState(false); // Controls background change
  const [showDropdown, setShowDropdown] = useState(false); // Controls dropdown visibility
  const [isHamburgerActive, setIsHamburgerActive] = useState(true); // Controls hamburger visibility
  const timeoutRef = useRef(null); // Ref to store the timeout ID
  const audioRef = useRef(new Audio(gitAudio)); // Ref to handle audio playback

  const handleMenuToggle = () => {
    // Clear any existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Hide the hamburger menu immediately
    setIsHamburgerActive(false);
    setIsMenuOpen(true);

    // Start playing audio
    const audio = audioRef.current;
    audio.loop = true; // Set audio to loop
    audio.play().catch((error) => {
      console.error('Audio playback failed:', error);
    });

    // Delay showing the dropdown menu by 10 seconds
    timeoutRef.current = setTimeout(() => {
      setShowDropdown(true);
    }, 34000); // 10 seconds
  };

  const handleLinkClick = () => {
    // Clear the timeout and reset state
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Pause audio and reset state
    const audio = audioRef.current;
    audio.pause();
    audio.currentTime = 0; // Reset audio to the start

    setIsMenuOpen(false);
    setShowDropdown(false);
    setIsHamburgerActive(true); // Show hamburger again after closing
  };

  return (
    <div
      className="landing-page"
      style={{
        backgroundImage: `url(${isMenuOpen ? gifImage : jpgImage})`,
      }}
    >
      {/* Hamburger Menu Icon */}
      {isHamburgerActive && (
        <div className="hamburger-menu" onClick={handleMenuToggle}>
          <div className="bar"></div>
          <div className="bar"></div>
          <div className="bar"></div>
        </div>
      )}

      {/* Dropdown Menu */}
      {showDropdown && (
        <div className="dropdown-menu">
          {navItems.map((item, index) => (
            <Link
              key={index}
              to={item.link}
              className="dropdown-item"
              onClick={handleLinkClick}
            >
              {item.title}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
