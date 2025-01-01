import React, { useState, useRef, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";

export default function GIVExiFIST() {
  const [playVideo, setPlayVideo] = useState(false);
  const videoRef = useRef(null);
  const navigate = useNavigate();

  const onPunchStateChange = useCallback(
    (event) => {
      if (event.data === window.YT.PlayerState.ENDED) {
        navigate("/BLOWurMIND"); // Navigate when video ends
      }
    },
    [navigate]
  );

  useEffect(() => {
    const initializeYouTubePlayer = () => {
      videoRef.current = new window.YT.Player("youtube-video", {
        videoId: "EnS5BQPKlOQ", // Your YouTube video ID
        events: {
          onStateChange: onPunchStateChange,
        },
        playerVars: {
          autoplay: 1,
          controls: 1,
          rel: 0,
          modestbranding: 1,
        },
      });
    };

    if (playVideo) {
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

    // Cleanup player when the component unmounts
    return () => {
      if (videoRef.current) {
        videoRef.current.destroy();
      }
    };
  }, [playVideo, onPunchStateChange]);

  const handlePlayVideo = () => {
    setPlayVideo(true);
  };

  return (
    <main className={playVideo ? "video-playing" : ""}>
      {!playVideo && (
        <header className="header">
          <h1 className="heading" id="coloredheading" onClick={handlePlayVideo}>
            PUNCH NOW!
          </h1>
        </header>
      )}

      {playVideo && (
        <div
          id="youtube-video"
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

      {!playVideo && (
        <div className="contents-container">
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
        </div>
      )}
    </main>
  );
}
