import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom'; // Assuming you're using React Router
import GIVExiFIST from '../videos/punchpooh.mp4';

export default function GOODayMITE() {
  const [playVideo, setPlayVideo] = useState(false); // Track if video should play
  const videoRef = useRef(null); // Reference to the video element
  const navigate = useNavigate(); // React Router navigation

  const handlePlayVideo = () => {
    setPlayVideo(true); // Trigger video playback mode
    if (videoRef.current) {
      videoRef.current.play();
    }
  };

  const handleVideoEnd = () => {
    navigate('/BLOWurMIND'); // Navigate to the target page
  };

  return (
    <div className={`page-container ${playVideo ? 'video-playing' : ''}`}>
      {!playVideo && (
        <header className="header">
          <div className="X-Scroll-Bar"></div>
          <h1 className="heading" id="coloredheading" onClick={handlePlayVideo}>
            GIVE xi FIST
          </h1>
        </header>
      )}

      {/* Fullscreen video */}
      {playVideo && (
        <video
          className="fullscreen-video"
          src={GIVExiFIST}
          ref={videoRef}
          onEnded={handleVideoEnd}
          autoPlay
          playsInline
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            zIndex: 1000, // Ensure it covers all other elements
          }}
        ></video>
      )}

      {!playVideo && (
        <main className="contents-container">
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
        </main>
      )}

      {!playVideo && (
        <footer className="acknowledgement">
          <p>Thank you for visiting my page!</p>
          <p>Copyright &copy; 2025. All Rights Reserved</p>
        </footer>
      )}
    </div>
  );
}
