import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

import logo from '../images/taiwan01.png';
import landingVideo from '../videos/landing.mp4';
import landingAudio from '../audios/landing.mp3';

export default function LIVEnoFEAR() {
  const [showVideo, setShowVideo] = useState(false);
  const [showLogo, setShowLogo] = useState(false);
  const [showTickers, setShowTickers] = useState(false);

  const videoRef = useRef(null);
  const audio1Ref = useRef(new Audio(landingAudio));
  const audio2Ref = useRef(new Audio(landingAudio));
  const timeoutRef = useRef(null);
  const isAudio1PlayingRef = useRef(true);

  const handleHeaderClick = () => {
    // Start overlapping audio playback
    playAudioWithOverlap(audio1Ref.current, audio2Ref.current);
  
    // Show video
    setShowVideo(true);
  
    // Delay the playback slightly to ensure the video is rendered
    setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.play();
      }
    }, 0); // Ensure this runs after the DOM updates
  
    // Set timeout to hide video and show logo after 18 seconds
    timeoutRef.current = setTimeout(() => {
      setShowVideo(false);
      setShowLogo(true);
  
      // Show tickers 1 second after the logo appears
      setTimeout(() => setShowTickers(true), 1000);
    }, 33000);
  };
  
  const playAudioWithOverlap = (audio1, audio2) => {
    const audioDuration = audio1.duration;
    const overlapTime = 1.5;

    audio1.play();

    const scheduleNextAudio = (currentAudio, nextAudio) => {
      const playTime = (audioDuration - overlapTime) * 1000;

      setTimeout(() => {
        nextAudio.currentTime = 0;
        nextAudio.play();
        isAudio1PlayingRef.current = !isAudio1PlayingRef.current;
      }, playTime);
    };

    scheduleNextAudio(audio1, audio2);

    audio1.addEventListener("ended", () => scheduleNextAudio(audio2, audio1));
    audio2.addEventListener("ended", () => scheduleNextAudio(audio1, audio2));
  };

  useEffect(() => {
    const audio1 = audio1Ref.current;
    const audio2 = audio2Ref.current;

    return () => {
      clearTimeout(timeoutRef.current);

      if (audio1) {
        audio1.pause();
        audio1.currentTime = 0;
      }
      if (audio2) {
        audio2.pause();
        audio2.currentTime = 0;
      }

      audio1?.removeEventListener("ended", () => {});
      audio2?.removeEventListener("ended", () => {});
    };
  }, []);

  return (
    <div className="page-container" style={{ position: "relative", height: "100vh", overflow: "hidden" }}>
      {showVideo && (
        <video
          ref={videoRef}
          src={landingVideo}
          className="background-video"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            zIndex: 1,
            opacity:"60%",
          }}
          muted
          loop
        />
      )}

      <header className="header" id="careofroot" style={{ zIndex: 2, position: "relative" }}>
        {!showVideo && !showLogo && (
          <h1 className="heading" onClick={handleHeaderClick} style={{ cursor: "pointer" }}>
            <p>CARE</p>
            <p>of</p>
            <p>ROOT</p>
          </h1>
        )}
      </header>

      <main style={{ zIndex: 3, position: "relative" }}>
        {showLogo && (
          <>
            <Link to="/LIVEnoFEAR" className="contents-container">
              <img src={logo} className="TAIWAN-logo" alt="TAIWAN Logo" />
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

      <footer className="acknowledgement" style={{ zIndex: 2, position: "relative" }}>
        <p>Thank you for visiting my page!</p>
        <p>Copyright &copy; 2025. All Rights Reserved</p>
      </footer>
    </div>
  );
}
