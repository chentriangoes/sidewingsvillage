import React, { useState, useRef, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";

import "@fontsource/archivo-black"; // Defaults to weight 400

export default function LANDING() {
  const [showVideo, setShowVideo] = useState(false);
  const [fadeState, setFadeState] = useState({ Push: false, To: false, Feel: false });
  const [disableClick, setDisableClick] = useState(false);

  const playerRef = useRef(null);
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
    }, 3600);
  };

    // Memoize the onPlayerStateChange function
    const onPlayerStateChange = useCallback(
      (event) => {
        if (event.data === window.YT.PlayerState.ENDED) {
          navigate("/GIVExiFIST"); // Navigate when video ends
        }
      },
      [navigate] // Add dependencies here
    );

    useEffect(() => {
      const initializeYouTubePlayer = () => {
        playerRef.current = new window.YT.Player("youtube-video", {
          videoId: "8uxf9rowuSc", // Your YouTube video ID
          events: {
            onStateChange: onPlayerStateChange,
          },
          playerVars: {
            autoplay: 1,
            controls: 1,
            rel: 0,
            modestbranding: 1,
          },
        });
      };
  
      if (showVideo) {
        if (!window.YT || !window.YT.Player) {
          // Load the API script dynamically if not already loaded
          const tag = document.createElement("script");
          tag.src = "https://www.youtube.com/iframe_api";
          const firstScriptTag = document.getElementsByTagName("script")[0];
          firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
  
          window.onYouTubeIframeAPIReady = initializeYouTubePlayer;
        } else {
          // If the API is already loaded, initialize the player directly
          initializeYouTubePlayer();
        }
      }

    // Cleanup to destroy the player when component unmounts
    return () => {
      if (playerRef.current) {
        playerRef.current.destroy();
      }
    };
  }, [showVideo, onPlayerStateChange]); // Include both dependencies

  return (
      <main className="showvideo">
      {showVideo && (
        <div
          id="youtube-video"
          title="YouTube video"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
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
        ></div>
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
