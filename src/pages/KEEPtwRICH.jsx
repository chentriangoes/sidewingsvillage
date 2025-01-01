import React from 'react';

// Array of video sources (src URLs)
const videoUrls = [
  "https://www.youtube.com/embed/W_N9w5e9NrE?autoplay=1&si=a-0vDYgam_FGH2Tg",
  "https://www.youtube.com/embed/cC3vNgxM_B8?autoplay=1&si=YvlTqg3APyiRNDac",
  "https://www.youtube.com/embed/KTi--TWTr9c?autoplay=1&si=ZFVidJ9wNnKcaP1J",
  "https://www.youtube.com/embed/Hb1WDxSoSec?autoplay=1&si=2R3fRCn0bCGxpa6k",
  "https://www.youtube.com/embed/d3L2uPuxOxU?autoplay=1&si=OJgnr86-UWmrLtqr",
  "https://www.youtube.com/embed/n8Bw94T-OqA?autoplay=1&si=KjECnf_V-KFnOczu",
  "https://www.youtube.com/embed/TNwnyA_N9ZM?autoplay=1&si=wXaMgLW_sCVVGzEi",
  "https://www.youtube.com/embed/Uh4QGey2zTk?autoplay=1&si=mu0DnMoii-mbt-yl",
  "https://www.youtube.com/embed/kSz9oD3snbg?autoplay=1&si=FqlfQVfmd3NaiFTg",
  "https://www.youtube.com/embed/bf1W-_x6Rvo?autoplay=1&si=xbQQGKdJcRo3bXyt",
];

export default function KEEEtwRICH () {

  // Calculate the current day's video index
  const today = new Date();
  const videoIndex = today.getDate() % videoUrls.length; // Cycles through videos based on the date

  return (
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
  );
}
