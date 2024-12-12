import React from 'react';
import { Link } from 'react-router-dom';

import './EYESonLIFE.css';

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
    <div>
      <h1 className="header-style">EYES on LIFE
      <Link to="/LIVEnoFEAR" className="logo-container">
          <img src={logo} className="App-logo" alt="Logo" />
        </Link>        
      </h1>
     <div className='contents-container'>
      <div className="image-container">
          <iframe
            width="560"
            height="315"
            src={videoUrls[videoIndex]}
            title="YouTube video player of the day"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          ></iframe>
        </div>   
        </div>
    </div>
  );
}
