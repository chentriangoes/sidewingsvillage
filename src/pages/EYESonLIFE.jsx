import React from 'react';
import { Link } from 'react-router-dom';

import logo from '/Users/yitsun/Downloads/yitsun_chen/src/images/TAIWAN01.png';

// Array of video sources (src URLs)
const videoUrls = [
  "https://www.youtube.com/embed/xZtRjV9HyzY?si=bNMlwaSDTHyRG6Vj",
  "https://www.youtube.com/embed/-AWoh41E_88?si=UITQxaNrvZ9Lsh-H",
  "https://www.youtube.com/embed/uBHcyMq9CSQ?si=LI7kFhLwe8yvoIR0",
  "https://www.youtube.com/embed/vc5gqPX9PFI?si=ZQodDinGgRTqwBch",
  "https://www.youtube.com/embed/bfBac2dwhYE?si=eJof90SjRiBwAURw",
  "https://www.youtube.com/embed/faKFnkMip0Y?si=POERm4TcHidxvpp6",
  "https://www.youtube.com/embed/XpXkFnl_5eQ?si=xTBonG3_1JGCgIKP",
  "https://www.youtube.com/embed/t2-ycOlyJn0?si=MzfPQn-N0nc8BfXm",
  "https://www.youtube.com/embed/eZmksym_eM8?si=dhL4j28wfyqqYpSB",
  "https://www.youtube.com/embed/ZW2ePFl0hOc?si=wal8MRKv1GDwp0kL",
  "https://www.youtube.com/embed/u3t1JapPwwY?si=URu9ZTaNsPNxX-AA",
  "https://www.youtube.com/embed/36nENpy1WzQ?si=GXRW9lngR0EOdeRv",
  "https://www.youtube.com/embed/TURJ0Jm8Rpw?si=d6oA5K4Xzjp5MsjD",
  "https://www.youtube.com/embed/cC0DpeL4FyE?si=SX5fO6XhbEyyBo03",
  "https://www.youtube.com/embed/yxFavMSBGy8?si=1EyrvLIzE1AuyQSR",
];

export default function EYESonLIFE() {
  // Calculate the current day's video index
  const today = new Date();
  const videoIndex = today.getDate() % videoUrls.length; // Cycles through videos based on the date

  return (
    <div className="page-container">

      <header className="header">
        <h1 className="heading">EYES on LIFE</h1>
      </header>      

      <div>
                      <div className="X-Scroll-Bar" id="empty">
                      <Link to="/LIVEnoFEAR" className="TAIWAN-logo-container">
                      <img src={logo} className="TAIWAN-logo" alt="TAIWAN Logo" />
                      </Link>
                      </div>
            </div> 

      <main className='contents-container'>

                <a href="https://openresearch-repository.anu.edu.au/server/api/core/bitstreams/e2dd8852-2dd2-41db-b645-a7d8c7637c5d/content" target="_blank" rel="noreferrer">
                   Narrativising AIDS
                </a>

          <iframe
            className="contents"       
            src={videoUrls[videoIndex]}
            title="YouTube video player of the day"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          ></iframe>
      </main>

      <footer className="acknowledgement">
        <p>Thank you for visiting my page!</p>
        <p>Copyright &copy; 2025. All Rights Reserved</p>
      </footer>

    </div>
  );
}
