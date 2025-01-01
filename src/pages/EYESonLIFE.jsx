import React from 'react';

// Array of video sources (src URLs)
const videoUrls = [
  "https://www.youtube.com/embed/xZtRjV9HyzY?autoplay=1&si=bNMlwaSDTHyRG6Vj",
  "https://www.youtube.com/embed/-AWoh41E_88?autoplay=1&si=UITQxaNrvZ9Lsh-H",
  "https://www.youtube.com/embed/uBHcyMq9CSQ?autoplay=1&si=LI7kFhLwe8yvoIR0",
  "https://www.youtube.com/embed/vc5gqPX9PFI?autoplay=1&si=ZQodDinGgRTqwBch",
  "https://www.youtube.com/embed/bfBac2dwhYE?autoplay=1&si=eJof90SjRiBwAURw",
  "https://www.youtube.com/embed/faKFnkMip0Y?autoplay=1&si=POERm4TcHidxvpp6",
  "https://www.youtube.com/embed/XpXkFnl_5eQ?autoplay=1&si=xTBonG3_1JGCgIKP",
  "https://www.youtube.com/embed/t2-ycOlyJn0?autoplay=1&si=MzfPQn-N0nc8BfXm",
  "https://www.youtube.com/embed/eZmksym_eM8?autoplay=1&si=dhL4j28wfyqqYpSB",
  "https://www.youtube.com/embed/ZW2ePFl0hOc?autoplay=1&si=wal8MRKv1GDwp0kL",
  "https://www.youtube.com/embed/u3t1JapPwwY?autoplay=1&si=URu9ZTaNsPNxX-AA",
  "https://www.youtube.com/embed/36nENpy1WzQ?autoplay=1&si=GXRW9lngR0EOdeRv",
  "https://www.youtube.com/embed/TURJ0Jm8Rpw?autoplay=1&si=d6oA5K4Xzjp5MsjD",
  "https://www.youtube.com/embed/cC0DpeL4FyE?autoplay=1&si=SX5fO6XhbEyyBo03",
  "https://www.youtube.com/embed/yxFavMSBGy8?autoplay=1&si=1EyrvLIzE1AuyQSR",
];

export default function EYESonLIFE() {
  // Calculate the current day's video index
  const today = new Date();
  const videoIndex = today.getDate() % videoUrls.length; // Cycles through videos based on the date

  return (
      <main className='contents-container'>
                <p>
                Interview project with 15 health providers for HIV/AIDS in Taiwan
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
