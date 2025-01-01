import React from 'react';

// Array of video sources (src URLs)
const videoUrls = [
  'https://www.youtube.com/embed/Geuzrl5h1tY?autoplay=1&si=T6lBbLeZFW2LwRfs',
  'https://www.youtube.com/embed/N7RnlUO2DOU?autoplay=1&si=8KOT8YUD2jt1dWwp',
  'https://www.youtube.com/embed/Hb1HVBLnU64?autoplay=1&si=CrzMLBjy101CVc3D',
  'https://www.youtube.com/embed/uLSyshu5nJk?autoplay=1&si=1-SVY8Cvu-qvSIhv',
];

export default function STARinASIA() {
  const today = new Date();
  const videoIndex = today.getDate() % videoUrls.length;

  return (
      <main className="contents-container">
        <p>
          Where Dr Chen is from (randomised content)
        </p>

        <iframe
          className="contents"
          src={videoUrls[videoIndex]}
          title="YouTube video"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </main>
  );
}
