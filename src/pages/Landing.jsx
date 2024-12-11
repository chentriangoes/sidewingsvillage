import React, { useState, useRef } from 'react'; // Removed useEffect since it's unused
import { Link } from 'react-router-dom';
import './Landing.css';

import jpgImage from '/Users/yitsun/Downloads/yitsun_chen/src/images/Landing01.jpg';
import gifImage from '/Users/yitsun/Downloads/yitsun_chen/src/images/Landing01.gif';
import logo from '/Users/yitsun/Downloads/yitsun_chen/src/images/TAIWAN01.png';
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
  const [showDropdown, setShowDropdown] = useState(false); // Controls dropdown visibility
  const [isHamburgerActive, setIsHamburgerActive] = useState(true); // Controls hamburger visibility
  const [currentImage, setCurrentImage] = useState(jpgImage); // Tracks current background image
  const [showLogo, setShowLogo] = useState(false); // Tracks visibility of the logo
  const timeoutRef = useRef(null); // Ref to store the timeout ID
  const audioRef = useRef(new Audio(gitAudio)); // Ref to handle audio playback

  const handleMenuToggle = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    setIsHamburgerActive(false);

    const audio = audioRef.current;
    audio.loop = true;
    audio.play().catch((error) => {
      console.error('Audio playback failed:', error);
    });

    setCurrentImage(gifImage);

    timeoutRef.current = setTimeout(() => {
      setShowDropdown(true);
      setShowLogo(true); // Show logo after 21 seconds
      setCurrentImage(null); // Stop using a background image
    }, 21000);
  };

  const handleLinkClick = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    const audio = audioRef.current;
    audio.pause();
    audio.currentTime = 0;

    setShowDropdown(false);
    setIsHamburgerActive(true);
    setCurrentImage(jpgImage);
    setShowLogo(false); // Hide logo when resetting
  };

  return (
    <div
      className="landing-page"
      style={{
        backgroundImage: currentImage ? `url(${currentImage})` : 'none',
      }}
    >
      {isHamburgerActive && (
        <div className="hamburger-menu" onClick={handleMenuToggle}>
          <div>LAND of TREE</div>
        </div>
      )}

      {showLogo && <img src={logo} alt="Logo" className="landing-logo" />}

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
            <footer className="landing-footer">
      <p>Copyright &copy; 2025. All Rights Reserved</p>
    </footer>
    </div>
  );
}
