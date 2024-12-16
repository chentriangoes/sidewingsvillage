import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

import logo from "/Users/yitsun/Downloads/yitsun_chen/src/images/TAIWAN01.png";
import gifImage from "/Users/yitsun/Downloads/yitsun_chen/src/images/Landing01.gif";
import gitAudio from "/Users/yitsun/Downloads/yitsun_chen/src/audios/Landing01.mp3";

export default function LIVEnoFEAR() {
  const [showGif, setShowGif] = useState(false);
  const [showLogo, setShowLogo] = useState(false);

  const audio1Ref = useRef(new Audio(gitAudio));
  const audio2Ref = useRef(new Audio(gitAudio));
  const timeoutRef = useRef(null);
  const isAudio1PlayingRef = useRef(true);

  const handleHeaderClick = () => {
    // Start overlapping audio playback
    playAudioWithOverlap(audio1Ref.current, audio2Ref.current);

    // Show GIF and hide header
    setShowGif(true);

    // Set timeout to hide GIF and show header/logo after 33 seconds
    timeoutRef.current = setTimeout(() => {
      setShowGif(false);
      setShowLogo(true);
    }, 33000);
  };

  const playAudioWithOverlap = (audio1, audio2) => {
    const audioDuration = audio1.duration; // Get the audio duration
    const overlapTime = 1.5; // Overlap by 1.5 seconds

    // Start the first audio
    audio1.play();

    // Add event listener to overlap playback
    const scheduleNextAudio = (currentAudio, nextAudio) => {
      const playTime = (audioDuration - overlapTime) * 1000; // Calculate when to play the next audio

      setTimeout(() => {
        nextAudio.currentTime = 0;
        nextAudio.play();
        isAudio1PlayingRef.current = !isAudio1PlayingRef.current; // Toggle between audio1 and audio2
      }, playTime);
    };

    scheduleNextAudio(audio1, audio2);

    // Loop playback by scheduling the next switch
    audio1.addEventListener("ended", () => scheduleNextAudio(audio2, audio1));
    audio2.addEventListener("ended", () => scheduleNextAudio(audio1, audio2));
  };

  useEffect(() => {
    // Copy the ref values to local variables to ensure consistent cleanup
    const audio1 = audio1Ref.current;
    const audio2 = audio2Ref.current;
  
    // Cleanup timeouts and stop audio playback
    return () => {
      clearTimeout(timeoutRef.current);
  
      // Use the local variables for cleanup
      if (audio1) audio1.pause();
      if (audio2) audio2.pause();
  
      audio1?.removeEventListener("ended", () => {});
      audio2?.removeEventListener("ended", () => {});
    };
  }, []);

  return (
    <div
      className="page-container"
      id="landing-background-gif"
      style={{
        backgroundImage: showGif ? `url(${gifImage})` : "none",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <header className="header" id="careofroot">
        {!showGif && !showLogo && (
          <h1 className="heading" onClick={handleHeaderClick}>
            <p>CARE</p>
            <p>of</p>
            <p>ROOT</p>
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
