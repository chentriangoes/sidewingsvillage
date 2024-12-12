import React from 'react';
import { Link } from 'react-router-dom';

import './HEARmeTALK.css';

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
    <div>
      <h1 className="header-style">HEAR me TALK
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