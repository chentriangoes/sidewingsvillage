import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

import landingVideo from "../videos/landing.mp4";
import '@fontsource/archivo-black'; // Defaults to weight 400

export default function LANDING() {
  const [showVideo, setShowVideo] = useState(false);
  const [fadeState, setFadeState] = useState({ Push: false, To: false, Feel: false });
  const [disableClick, setDisableClick] = useState(false);

  const videoRef = useRef(null);
  const navigate = useNavigate();

  const handleHeaderClick = () => {
    if (disableClick) return;

    setDisableClick(true);
    setFadeState({ ...fadeState, Push: true });
    setTimeout(() => setFadeState((prev) => ({ ...prev, To: true })), 1000);
    setTimeout(() => setFadeState((prev) => ({ ...prev, Feel: true })), 2000);

    setTimeout(() => {
      setShowVideo(true);
      setFadeState({ Push: false, To: false, Feel: false });
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.play();
        }
      }, 0);
    }, 3600);
  };

  const handleLandingVideoEnd = () => navigate("/GIVExiFIST");

  return (
      <main className="showvideo">
      {showVideo && (
        <video
          ref={videoRef}
          src={landingVideo}
          onEnded={handleLandingVideoEnd}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            zIndex: 1,
            opacity: "88%",
          }}
        />
      )}

      {!showVideo && (
        <header
          style={{
            zIndex: 2,
            position: "relative",
          }}
        >
          <h1 className="pushtofeel">
            <p className={`fade-element ${fadeState.Push ? "fade-out" : ""}`}>PUSH</p>
            <div
              className={`special-effect-container ${fadeState.Push ? "fade-out" : ""}`}
              onClick={handleHeaderClick}
              style={{
                cursor: disableClick ? "not-allowed" : "pointer",
              }}
            >
              <div className="special-text-effect">
                <div className="triangle">點</div>
                <div className="square">關</div>
                <div className="circle">陳</div>
                <div className="words">
                  <span>L</span>
                  <span>E</span>
                  <span>N</span>
                  <span>S</span>
                </div>
                <div className="words">
                  <span>O</span>
                  <span>F</span>
                </div>
                <div className="words">
                  <span>L</span>
                  <span>I</span>
                  <span>F</span>
                  <span>E</span>
                </div>
              </div>
            </div>
            <p className={`fade-element ${fadeState.To ? "fade-out" : ""}`}>to</p>
            <p className={`fade-element ${fadeState.Feel ? "fade-out" : ""}`}>FEEL</p>
          </h1>
        </header>
      )}

      {showVideo && (
        <p className="replacement-paragraph">TREK us BACK</p>
      )}
      </main>
  );
}
