import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

import Yitsun_PhD from '/Users/yitsun/Downloads/yitsun_chen/src/images/YITSUNCHEN_PHD.jpeg';
import logo from '/Users/yitsun/Downloads/yitsun_chen/src/images/TAIWAN01.png';

export default function MOREDrCHEN() {
  const [acknowledged, setAcknowledged] = useState(false); // Track if the action has been acknowledged

  useEffect(() => {
    let timer;
    if (acknowledged) {
      timer = setTimeout(() => setAcknowledged(false), 3000); // Hide the message after 3 seconds
    }
    return () => clearTimeout(timer); // Cleanup timer on unmount
  }, [acknowledged]);

  // Function to handle the CV view
  const handleView = () => {
    const link = document.createElement('a');
    link.href =
      'https://openresearch-repository.anu.edu.au/bitstreams/e2dd8852-2dd2-41db-b645-a7d8c7637c5d/download';
    link.target = '_blank'; // Open the link in a new tab
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setAcknowledged(true); // Set acknowledgment state to true
  };

  return (
    <div>
      <h1 className="header-style">
        MORE Dr CHEN
        <Link to="/LIVEnoFEAR" className="logo-container">
          <img src={logo} className="App-logo" alt="Logo" />
        </Link>
      </h1>
      <div>
      <div className="gif-container">
        <img
          className="responsive-gif"
          src={Yitsun_PhD}
          alt="View CV"
          onClick={handleView} // Trigger the view action when the GIF is clicked
          role="button" // Accessibility for the GIF
        />
      </div>
      {acknowledged && <p className="acknowledgement">Thank you and have fun!</p>}
    </div>
           </div>
  );
}
