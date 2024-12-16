import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

import logo from "/Users/yitsun/Downloads/yitsun_chen/src/images/TAIWAN01.png";
import gifImage from "/Users/yitsun/Downloads/yitsun_chen/src/images/Landing01.gif";
import gitAudio from "/Users/yitsun/Downloads/yitsun_chen/src/audios/Landing01.mp3";

export default function LIVEnoFEAR() {
  const [showGif, setShowGif] = useState(false);
  const [showLogo, setShowLogo] = useState(false);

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
      <header className="header" id="careofroot">
        {!showGif && !showLogo && (
          <h1 className="heading" onClick={handleHeaderClick}>
            <p>CARE</p><p>of</p><p>ROOT</p>
          </h1>
        )}
      </header>

      <main>
        {showLogo && (
          <Link to="/LIVEnoFEAR" className="contents-container">
            <img
              src={logo}
              className="TAIWAN-logo"
              alt="TAIWAN Logo"
            />
          </Link>
        )}
      </main>

      <footer className="acknowledgement">
        <p>Thank you for visiting my page!</p>
        <p>Copyright &copy; 2025. All Rights Reserved</p>
      </footer>
    </div>
  );
}
