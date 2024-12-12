import React from 'react';
import { Link } from 'react-router-dom';

import './GOODayMITE.css';

import logo from '/Users/yitsun/Downloads/yitsun_chen/src/images/TAIWAN01.png';

// Array of video sources (src URLs)
const videoUrls = [
  "https://drive.google.com/file/d/1nNISxhEBPP7Q9Zc9LSLwO_3PXg1MpQ-2/view?usp=sharing",
  "https://drive.google.com/file/d/1nfMnu2VPNnO-oLzgNUfKAPxxBReyV-vt/view?usp=sharing",
];

export default function GOODayMITE () {

  // Calculate the current day's video index
  const today = new Date();
  const videoIndex = today.getDate() % videoUrls.length; // Cycles through videos based on the date

  return (
    <div>
      <h1 className="header-style">GOOD ay MITE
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