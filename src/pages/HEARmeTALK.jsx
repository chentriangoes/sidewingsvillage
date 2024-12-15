import React from 'react';
import { Link } from 'react-router-dom';

import logo from '/Users/yitsun/Downloads/yitsun_chen/src/images/TAIWAN01.png';

// Array of video sources (src URLs)
const videoUrls = [
  "https://drive.google.com/file/d/1EylC4srhxblZgpMQZVwa6MMC4gwF-Ew6/view?usp=sharing",
  "https://drive.google.com/file/d/1hk2ejOv8Z-o2wNT9-ljRuDHO2FTvXC3g/view?usp=sharing",
  "https://drive.google.com/file/d/1k79rGM7GSXlZv5b-WX5beVFWHUwh28kS/view?usp=sharing",
  "https://drive.google.com/file/d/1X9YBX_sTgjOmSEWEjWThgN9uQ4NDOX7V/view?usp=sharing",
  "https://drive.google.com/file/d/13LcXFEVJ9ORJTMMh7OZWWaE9NYYgNzM9/view?usp=sharing",
];

export default function HEARmeTALK() {

  // Calculate the current day's video index
  const today = new Date();
  const videoIndex = today.getDate() % videoUrls.length; // Cycles through videos based on the date

  return (
    <div className="page-container">

      <header className="header">
        <h1 className="heading">HEAR me TALK</h1>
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