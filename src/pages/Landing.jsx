import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

import logo from "/Users/yitsun/Downloads/yitsun_chen/src/images/TAIWAN01.png";
import gifImage from "/Users/yitsun/Downloads/yitsun_chen/src/images/Landing01.gif";
import gitAudio from "/Users/yitsun/Downloads/yitsun_chen/src/audios/Landing01.mp3";

// Navigation items
const navItems = [
  { title: "GOOD ay MITE", link: "/GOODayMITE" },
  { title: "EYES on LIFE", link: "/EYESonLIFE" },
  { title: "CODE is LINK", link: "/CODEisLINK" },
  { title: "HEAR me TALK", link: "/HEARmeTALK" },
  { title: "KEEP tw RICH", link: "/KEEPtwRICH" },
  { title: "OPEN to WORK", link: "/OPENtoWORK" },
  { title: "MORE Dr CHEN", link: "/MOREDrCHEN" },
  { title: "BLOW ur MIND", link: "/BLOWurMIND" },
];

export default function LIVEnoFEAR() {
  const [showGif, setShowGif] = useState(false);
  const [showLogo, setShowLogo] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const audioRef = useRef(new Audio(gitAudio));
  const timeoutRef = useRef(null);

  const handleHeaderClick = () => {
    // Start audio, show GIF, and hide header
    audioRef.current.play();
    setShowGif(true);

    // Set timeout to hide GIF and show header/logo after 3 seconds
    timeoutRef.current = setTimeout(() => {
      setShowGif(false);
      setShowLogo(true);
    }, 3000);
  };

  const handleLogoClick = () => {
    setIsMenuOpen((prev) => !prev);
  };

  useEffect(() => {
    // Clean up timeout when component unmounts
    return () => {
      clearTimeout(timeoutRef.current);
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    };
  }, []);

  return (
    <div
      className="page-container"
      style={{
        backgroundImage: showGif ? `url(${gifImage})` : "none",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <header className="header">
        {!showGif && !showLogo && (
          <h1 className="heading" id="careofroot" onClick={handleHeaderClick}>
            CARE of ROOT
          </h1>
        )}
      </header>

      <main className="contents-container">
        {showLogo && (
         <div className="logo-wrapper">
          <img
            src={logo}
            className="TAIWAN-logo"
            onClick={handleLogoClick}
            alt="TAIWAN Logo"
          />
          </div>
        )}
        {isMenuOpen && (
          <div className="X-Scroll-Bar">
            {navItems.map((item, index) => (
              <Link
                key={index}
                to={item.link}
                className="X-Scroll-Bar-Item"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.title}
              </Link>
            ))}
          </div>
        )}
      </main>

      <footer className="acknowledgement">
        <p>Thank you for visiting my page!</p>
        <p>Copyright &copy; 2025. All Rights Reserved</p>
      </footer>
    </div>
  );
}