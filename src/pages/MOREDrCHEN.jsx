import React, { useState, useEffect } from 'react';

import Yitsun_PhD from '../images/YITSUNCHEN_PHD.jpeg';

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
    <div>

      <main className="contents-container">
      <p>
      Free open resource
                </p>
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
    </div>
  );
}
