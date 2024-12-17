import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

import logo from "/Users/yitsun/Downloads/Yi-tsun_Chen/src/images/TAIWAN01.png";
import gifImage from "/Users/yitsun/Downloads/Yi-tsun_Chen/src/images/Landing01.gif";
import gitAudio from "/Users/yitsun/Downloads/Yi-tsun_Chen/src/audios/Landing01.mp3";

export default function LIVEnoFEAR() {
  const [showGif, setShowGif] = useState(false);
  const [showLogo, setShowLogo] = useState(false);
  const [showTickers, setShowTickers] = useState(false);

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

      // Show tickers 1 second after the logo appears
      setTimeout(() => setShowTickers(true), 1000);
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
    // Copy the ref values to local variables
    const audio1 = audio1Ref.current;
    const audio2 = audio2Ref.current;
  
    // Cleanup timeouts and stop audio playback
    return () => {
      clearTimeout(timeoutRef.current);
  
      // Stop audio playback
      if (audio1) {
        audio1.pause();
        audio1.currentTime = 0; // Reset to start
      }
      if (audio2) {
        audio2.pause();
        audio2.currentTime = 0; // Reset to start
      }
  
      // Remove event listeners
      audio1?.removeEventListener("ended", () => {});
      audio2?.removeEventListener("ended", () => {});
    };
  }, []); // Empty dependency array to run once on mount
  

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
          <>
            <Link to="/LIVEnoFEAR" className="contents-container">
              <img
                src={logo}
                className="TAIWAN-logo"
                alt="TAIWAN Logo"
              />
            </Link>

            {showTickers && (
              <>
                {/* Ticker 1 */}
                <div className="ticker-wrap-right-to-left">
                  <div className="ticker-right-to-left">
                    <span className="item-collection-1">
                      <span className="item">我支持臺灣獨立！ ➜</span>
                      <span className="item">川普是被定讞的重罪犯！ ➜</span>
                      <span className="item">馬斯克是無藥可救的白痴！ ➜</span>
                      <span className="item">網頁更新 - 出爐！ ➜</span>
                    </span>
                    <span className="item-collection-2">
                      <span className="item">習近平必須下臺 - 撤職！ ➜</span>
                      <span className="item">聖誕老人來找你算帳！ ➜</span>
                      <span className="item">真新聞中心 - 上線 ➜</span>
                      <span className="item">你健康我健康大家都健康 - 挺台入衛 ➜</span>
                    </span>
                  </div>
                </div>

                {/* Ticker 2 */}
                <div className="ticker-wrap-left-to-right">
                  <div className="ticker-left-to-right">
                    <span className="item-collection-3">
                      <span className="item">!ECNEDNEPEDNI NAWIAT TROPPUS I ➜</span>
                      <span className="item">!NOLEF DETCIVNOC a si PMURT ➜</span>
                      <span className="item">!ERUC ON - !TOIDI na si NOLE ➜</span>
                      <span className="item">!woN tuO - HCNUAL EGAPBEW DETADPU ➜</span>
                    </span>
                    <span className="item-collection-4">
                      <span className="item">!OG OT - TOG SAH NIPGNIJIX OH OH YEH YEH ➜</span>
                      <span className="item">!UOY - RETFA GNIMOC si ATNAS ➜</span>
                      <span className="item">!WON tuO - ERTNEC SWEN LAER ➜</span>
                      <span className="item">!NAWIAT rof NU - LLA rof HTLAEH ➜</span>
                    </span>
                  </div>
                </div>
              </>
            )}
          </>
        )}
      </main>

      <footer className="acknowledgement">
        <p>Thank you for visiting my page!</p>
        <p>Copyright &copy; 2025. All Rights Reserved</p>
      </footer>
    </div>
  );
}
