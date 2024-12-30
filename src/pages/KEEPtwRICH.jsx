import React from 'react';

// Array of video sources (src URLs)
const videoUrls = [
  "https://www.youtube.com/embed/W_N9w5e9NrE?si=a-0vDYgam_FGH2Tg",
  "https://www.youtube.com/embed/cC3vNgxM_B8?si=YvlTqg3APyiRNDac",
  "https://www.youtube.com/embed/KTi--TWTr9c?si=ZFVidJ9wNnKcaP1J",
  "https://www.youtube.com/embed/Hb1WDxSoSec?si=2R3fRCn0bCGxpa6k",
  "https://www.youtube.com/embed/d3L2uPuxOxU?si=OJgnr86-UWmrLtqr",
  "https://www.youtube.com/embed/n8Bw94T-OqA?si=KjECnf_V-KFnOczu",
  "https://www.youtube.com/embed/TNwnyA_N9ZM?si=wXaMgLW_sCVVGzEi",
  "https://www.youtube.com/embed/Uh4QGey2zTk?si=mu0DnMoii-mbt-yl",
  "https://www.youtube.com/embed/kSz9oD3snbg?si=FqlfQVfmd3NaiFTg",
  "https://www.youtube.com/embed/bf1W-_x6Rvo?si=xbQQGKdJcRo3bXyt",
];

export default function KEEEtwRICH () {

  // Calculate the current day's video index
  const today = new Date();
  const videoIndex = today.getDate() % videoUrls.length; // Cycles through videos based on the date

  return (
    <div>                  

      <main className="contents-container">
      <p>
      Selection for chip in with Taiwan
                </p>

        <iframe
          className="contents"
            src={videoUrls[videoIndex]}
            title="YouTube video player of the day"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          ></iframe>
        </main>

    </div>
  );
}