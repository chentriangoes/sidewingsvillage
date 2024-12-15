import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

import Career from '../downloads/CV_Yi-Tsun.pdf';
import portraitGif from '/Users/yitsun/Downloads/yitsun_chen/src/images/portrait-sketch-1.gif';
import logo from '/Users/yitsun/Downloads/yitsun_chen/src/images/TAIWAN01.png';

export default function OPENtoWORK() {
  const [downloaded, setDownloaded] = useState(false); // Track if the CV has been downloaded

  useEffect(() => {
    let timer;
    if (downloaded) {
      timer = setTimeout(() => setDownloaded(false), 3000); // Hide the message after 3 seconds
    }
    return () => clearTimeout(timer); // Cleanup timer on unmount
  }, [downloaded]);

  // Function to handle the CV download
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = Career;
    link.download = 'CV_Yi-Tsun.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setDownloaded(true); // Set download state to true once the CV is downloaded
  };

  return (
    <div className="page-container">

      <header className="header">
        <h1 className="heading">OPEN to WORK</h1>
      </header>       

      <div>
                      <div className="X-Scroll-Bar" id="empty">
                      <Link to="/LIVEnoFEAR" className="TAIWAN-logo-container">
                      <img src={logo} className="TAIWAN-logo" alt="TAIWAN Logo" />
                      </Link>
                      </div>
            </div>      
                          
            
      <main className="contents-container">
              <a href="https://openresearch-repository.anu.edu.au/server/api/core/bitstreams/e2dd8852-2dd2-41db-b645-a7d8c7637c5d/content" target="_blank" rel="noreferrer">
                   Narrativising AIDS
                </a>
                {downloaded && <p className="thankyou">Thank you and have fun!</p>}
        <img
          className="contents"//check if I can use contents as className
          src={portraitGif}
          alt="Download CV"
          onClick={handleDownload} // Trigger the download only when the GIF is clicked
          role="button" // Accessibility for the GIF
        />
      </main>

      <footer className="acknowledgement">
        <p>Thank you for visiting my page!</p>
        <p>Copyright &copy; 2025. All Rights Reserved</p>
      </footer>
    </div>
  );
}