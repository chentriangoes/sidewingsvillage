import React, { useState, useEffect } from 'react';

import Career from '../downloads/CV_Yi-Tsun.pdf';
import portraitGif from '../images/portrait-sketch-1.gif';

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
    <div>       
      <main className="contents-container">
              <p>
              Dr CHEN's independent work experience
                </p>
                {downloaded && <p className="thankyou">Thank you and have fun!</p>}
        <img
          className="contents"
          id="contents-gif"
          src={portraitGif}
          alt="Download CV"
          onClick={handleDownload} // Trigger the download only when the GIF is clicked
          role="button" // Accessibility for the GIF
        />
      </main>
    </div>
  );
}