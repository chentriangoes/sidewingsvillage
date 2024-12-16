import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

import Yitsun_PhD from '/Users/yitsun/Downloads/yitsun_chen/src/images/YITSUNCHEN_PHD.jpeg';
import logo from '/Users/yitsun/Downloads/yitsun_chen/src/images/TAIWAN01.png';

export default function MOREDrCHEN() {
  const [downloaded, setDownloaded] = useState(false); // Track if the action has been acknowledged

  useEffect(() => {
    let timer;
    if (downloaded) {
      timer = setTimeout(() => setDownloaded(false), 3000); // Hide the message after 3 seconds
    }
    return () => clearTimeout(timer); // Cleanup timer on unmount
  }, [downloaded]);

  // Function to handle the CV view
  const handleView = () => {
    const link = document.createElement('a');
    link.href =
      'https://openresearch-repository.anu.edu.au/bitstreams/e2dd8852-2dd2-41db-b645-a7d8c7637c5d/download';
    link.target = '_blank'; // Open the link in a new tab
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setDownloaded(true); // Set acknowledgment state to true
  };

  return (
    <div className="page-container">

      <header className="header">
        <h1 className="heading">MORE Dr CHEN</h1>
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
          className="contents"
          id="contents-gif"
          src={Yitsun_PhD}
          alt="View CV"
          onClick={handleView} // Trigger the view action when the GIF is clicked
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
