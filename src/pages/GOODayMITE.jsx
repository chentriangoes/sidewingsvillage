import React from 'react';
import { Link } from 'react-router-dom';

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
    <div className="page-container">

      <header className="header">
        <h1 className="heading">GOOD ay MITE</h1>
      </header>     
      
      <div>
                      <div className="X-Scroll-Bar">
                      <Link to="/LIVEnoFEAR" className="TAIWAN-logo-container">
                      <img src={logo} className="TAIWAN-logo" alt="TAIWAN Logo" />
                      </Link>
                      </div>
            </div>   

     <main className='contents-container'>
     <a href="https://openresearch-repository.anu.edu.au/server/api/core/bitstreams/e2dd8852-2dd2-41db-b645-a7d8c7637c5d/content" target="_blank" rel="noreferrer">
     🔗 connecting to the disconnected 🔗 (videos👇)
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